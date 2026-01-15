import math
import torch
import torch.nn as nn
from transformers import DistilBertModel

class ClusteringAttention(nn.Module):
    def __init__(self, hidden_size: int, num_clusters: int, num_heads: int = 4, dropout: float = 0.1):
        super().__init__()
        self.num_clusters = num_clusters
        self.hidden_size = hidden_size
        self.multihead = nn.MultiheadAttention(embed_dim=hidden_size, num_heads=num_heads, dropout=dropout)
        # Initialize cluster centroids with more diverse initialization
        # Use orthogonal initialization with different scales for each cluster
        cluster_centroids = torch.empty(num_clusters, hidden_size)
        for i in range(num_clusters):
            # Create more diverse initial centroids
            nn.init.orthogonal_(cluster_centroids[i:i+1], gain=0.8)
            # Add intentional bias to each cluster for diversity
            bias = torch.randn(hidden_size) * 0.3
            cluster_centroids[i] = cluster_centroids[i] + bias
        self.cluster_centroids = nn.Parameter(cluster_centroids)
        
        # Projection layer to map BERT embeddings to cluster space (helps differentiate inputs)
        self.cluster_projection = nn.Linear(hidden_size, hidden_size)
        nn.init.xavier_uniform_(self.cluster_projection.weight)
        nn.init.zeros_(self.cluster_projection.bias)
    
    def forward(self, x: torch.Tensor):
        """
        Args:
            x: Tensor of shape (batch, hidden_size)
        
        Returns:
            fused: Fused representation of shape (batch, hidden_size)
            cluster_weights: Attention weights for cluster assignments (batch, num_clusters)
        """
        # Normalize input BERT embeddings directly (don't lose semantic information through projection)
        x_norm = torch.nn.functional.normalize(x, p=2, dim=1)
        
        # Compute cosine similarity directly with cluster centroids (bypass untrained projection)
        centroids_norm = torch.nn.functional.normalize(self.cluster_centroids, p=2, dim=1)
        scores = torch.matmul(x_norm, centroids_norm.t())  # (batch, num_clusters)
        
        # Apply lower temperature for sharper, more differentiated distribution
        # This makes the model more responsive to input differences
        temperature = 0.8  # Lower temperature = sharper distribution, more variation
        scores = scores / temperature
        
        cluster_weights = torch.softmax(scores, dim=1)  # (batch, num_clusters)
        
        # MultiheadAttention for richer representation (but use original input, not projected)
        x_seq = x.unsqueeze(0)
        attn_output, _ = self.multihead(query=x_seq, key=x_seq, value=x_seq)
        attn_output = attn_output.squeeze(0)  # (batch, hidden_size)
        
        # Generate a cluster context for each instance
        cluster_context = torch.matmul(cluster_weights, self.cluster_centroids)  # (batch, hidden_size)
        
        # Fuse the attention output with cluster context
        # Use more of the original BERT embedding to preserve semantic information
        fused = 0.7 * attn_output + 0.3 * cluster_context
        return fused, cluster_weights

class TextRecommender(nn.Module):
    def __init__(self, num_recommendations: int, num_clusters: int = 3, dropout: float = 0.1, bert_model=None):
        super().__init__()
        self.bert = DistilBertModel.from_pretrained("distilbert-base-uncased") if bert_model is None else bert_model
        self.dropout = nn.Dropout(dropout)
        self.hidden_size = self.bert.config.hidden_size
        self.num_clusters = num_clusters
        
        # Initialize cluster attention with semantic seed phrases
        # This makes clusters represent actual concepts rather than random vectors
        self.cluster_attention = self._init_cluster_attention_with_semantic_seeds(dropout)
        
        # Use better initialization for classifier
        self.classifier = nn.Linear(self.hidden_size, num_recommendations)
        # Initialize classifier with Xavier uniform for better gradient flow
        nn.init.xavier_uniform_(self.classifier.weight, gain=0.5)
        nn.init.zeros_(self.classifier.bias)
    
    def _init_cluster_attention_with_semantic_seeds(self, dropout: float):
        """Initialize cluster centroids using BERT embeddings of semantic seed phrases"""
        from transformers import DistilBertTokenizerFast
        
        # Define seed phrases that represent different semantic clusters
        # These should cover the main topics we want to detect
        seed_phrases = [
            "machine learning neural networks deep learning artificial intelligence",
            "privacy security encryption federated learning data protection",
            "business strategy planning marketing analysis management"
        ]
        
        # If we have fewer seed phrases than clusters, add generic ones
        while len(seed_phrases) < self.num_clusters:
            seed_phrases.append("general content information knowledge")
        
        # Take only as many as we have clusters
        seed_phrases = seed_phrases[:self.num_clusters]
        
        # Get BERT embeddings for seed phrases
        tokenizer = DistilBertTokenizerFast.from_pretrained("distilbert-base-uncased")
        
        with torch.no_grad():
            cluster_centroids_list = []
            for phrase in seed_phrases:
                enc = tokenizer(phrase, return_tensors="pt", padding=True, truncation=True, max_length=32)
                outputs = self.bert(enc["input_ids"], enc["attention_mask"])
                # Use CLS token representation
                cls_embedding = outputs[0][:, 0]  # (1, hidden_size)
                cluster_centroids_list.append(cls_embedding.squeeze(0))
            
            # Stack into tensor (num_clusters, hidden_size)
            cluster_centroids = torch.stack(cluster_centroids_list)
            # Normalize for cosine similarity
            cluster_centroids = torch.nn.functional.normalize(cluster_centroids, p=2, dim=1)
            # Add small random noise for diversity
            cluster_centroids = cluster_centroids + torch.randn_like(cluster_centroids) * 0.05
        
        # Create ClusteringAttention with initialized centroids
        cluster_attention = ClusteringAttention(
            hidden_size=self.hidden_size, 
            num_clusters=self.num_clusters, 
            dropout=dropout
        )
        # Replace random centroids with semantic ones
        with torch.no_grad():
            cluster_attention.cluster_centroids.data = cluster_centroids
        
        return cluster_attention
    
    def forward(self, input_ids, attention_mask):
        outputs = self.bert(input_ids=input_ids, attention_mask=attention_mask)
        pooled_output = outputs[0][:, 0]  # Use CLS token representation
        
        # Use mean pooling as well for richer representation (combine CLS with mean)
        mean_pooled = outputs[0].mean(dim=1)  # Mean pooling over sequence length
        # Combine CLS and mean pooling for better semantic representation
        pooled_output = 0.6 * pooled_output + 0.4 * mean_pooled
        
        pooled_output = self.dropout(pooled_output)
        
        # Apply clustering-based attention.
        fused, cluster_weights = self.cluster_attention(pooled_output)
        
        # Generate recommendations from the fused representation with residual connection
        recommendations = self.classifier(fused) + self.classifier(pooled_output) * 0.1  # Residual connection
        return recommendations, cluster_weights