# Model Issue: Low Variation in Output

## Problem
The model outputs (cluster weights and recommendations) show minimal variation when input text changes drastically. This is happening because:

### Root Cause
1. **Untrained Layers**: The model uses randomly initialized layers (`ClusteringAttention`, `classifier`) that haven't been trained on any data
2. **Random Cluster Centroids**: Even with semantic initialization, the cluster centroids are not learned - they're static initializations
3. **Projection Layer**: The `cluster_projection` layer is randomly initialized and untrained, which dilutes the meaningful BERT embeddings
4. **Classifier**: The final `classifier` layer is randomly initialized, so it doesn't produce meaningful recommendations

## Current Architecture
- ✅ BERT (DistilBERT) - **PRETRAINED** and produces different embeddings for different inputs
- ❌ ClusteringAttention - **RANDOMLY INITIALIZED** (even with semantic seeds, not trained)
- ❌ Cluster projection - **RANDOMLY INITIALIZED** and untrained
- ❌ Classifier - **RANDOMLY INITIALIZED** and untrained

## Why BERT Embeddings Don't Help Much
While BERT produces different embeddings for different inputs, these differences get lost when passed through:
1. Random cluster centroids (don't represent learned concepts)
2. Random projection layer (mixes dimensions arbitrarily)
3. Random classifier (doesn't map to meaningful features)

## Solutions

### Option 1: Train the Model (RECOMMENDED)
The model needs to be trained on labeled data to learn:
- Which cluster centroids represent which semantic concepts
- How to map BERT embeddings to cluster assignments
- How to produce meaningful recommendations

**Training Required:**
- Dataset with text samples and labels/targets
- Training loop using federated learning (FL)
- Multiple rounds of federated training

### Option 2: Use Untrained Model with Better Heuristics (CURRENT)
- Initialize cluster centroids with semantic seed phrases (done)
- Use lower temperature for sharper distributions
- Make model rely more directly on BERT embeddings

**Limitations:**
- Still untrained, so limited effectiveness
- Cluster assignments are heuristic, not learned
- Recommendations are not meaningful without training

### Option 3: Simplify Architecture (FOR DEMO)
- Remove untrained layers
- Use BERT embeddings directly with cosine similarity to predefined concept vectors
- Use simpler heuristics for "recommendations"

## Expected Behavior

### After Training (Option 1)
- Different input texts should produce different cluster weight distributions
- Cluster weights should reflect semantic similarity to learned concepts
- Recommendations should be meaningful and vary with input

### Current Untrained Model (Option 2)
- Small variations in cluster weights (5-10% difference between inputs)
- Cluster weights are close to uniform (33% each for 3 clusters)
- Recommendations are random-like and don't reflect input semantics
- Limited practical use without training

## Recommendation

For a **production system** or **meaningful results**: Train the model using federated learning on actual data.

For a **demo/prototype**: The current approach shows the architecture works, but outputs are heuristic rather than learned. Consider:
1. Adding visual indicators that this is a demo/untrained model
2. Using Option 3 (simplified architecture) for clearer demo
3. Including training scripts/instructions for actual deployment

## Testing Training

To test if training helps, you can:
1. Create a small labeled dataset
2. Run a few federated learning rounds (see `main.py` for FL setup)
3. Load the trained model in `routes.py`
4. Compare outputs before and after training

## Files Related to Training
- `fl_model/client.py` - Federated learning client
- `fl_model/server.py` - Federated learning server
- `main.py` - Entry point for training
- `fl_model/utils.py` - Training utilities

