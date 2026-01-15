# Important: Model Training Status

## ⚠️ Current Model Status: **UNTRAINED**

The FlowSocial model is currently **running with an untrained model**. This means:

### What Works ✅
- BERT embeddings are pretrained and produce different embeddings for different inputs
- The architecture is correctly implemented
- The model loads and runs without errors
- API endpoints are functional

### What Doesn't Work Well ⚠️
- **Cluster weights show minimal variation** (~32-35% for each cluster regardless of input)
- **Recommendations are not meaningful** - they're produced by untrained layers
- **Limited practical use** without training on actual data

## Why This Happens

The model has several untrained layers:
1. **ClusteringAttention** - Cluster centroids are initialized with semantic seeds but not trained
2. **Cluster projection** - Randomly initialized (currently bypassed)
3. **Classifier** - Randomly initialized, produces random-like recommendations

While BERT embeddings DO vary with different inputs, these differences get diluted through the untrained layers.

## Solutions

### Option 1: Train the Model (Production Ready)
To get meaningful results, train the model using federated learning:

```bash
# Terminal 1: Start FL Server
cd project
python main.py --mode server

# Terminal 2: Start FL Client (repeat for multiple clients)
python main.py --mode client --server_address localhost:8080
```

**Requirements:**
- Labeled training data
- Multiple clients for federated learning
- Training loop (see `fl_model/client.py`)

### Option 2: Accept Limitations for Demo
The current model serves as a **demonstration of the architecture**, showing:
- How the federated learning system works
- The API structure
- The frontend interface

**Note:** Actual production use requires training.

## Expected Behavior

### Untrained Model (Current)
- Small variations in outputs (~2-3% difference between inputs)
- Cluster weights near uniform distribution
- Recommendations are heuristic, not learned

### Trained Model (After Training)
- Significant variations in outputs based on input semantics
- Cluster weights reflect actual topic distributions
- Recommendations are meaningful and useful

## Testing the Model

Use the test prompts in `TEST_PROMPTS.md` to see how the model responds. Even with an untrained model, you should see:
- Small but detectable differences in cluster weights
- Variations in recommendation values (though not semantically meaningful)
- Different dominant clusters for different input types

## Files to Train

- `fl_model/client.py` - Contains training logic
- `fl_model/server.py` - FL server for aggregation
- `main.py` - Entry point for training
- `models/text_recommender.py` - Model architecture

## Next Steps

1. **For Demo**: Current setup is fine - it demonstrates the system architecture
2. **For Production**: Train the model with actual labeled data
3. **For Development**: Add training scripts and sample datasets

