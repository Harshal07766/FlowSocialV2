# Test Prompts for FlowSocial Text Recommendation Model

## Technical & Machine Learning
1. **"I'm building a neural network for image classification using convolutional layers and transfer learning"**
   - Should show high Technical ML weight
   - High Technical Depth score

2. **"Working on a federated learning framework for training models across distributed devices without sharing raw data"**
   - Should detect both Technical ML and Privacy & Security
   - High Implementation and Architecture scores

3. **"Implementing a transformer model with attention mechanisms for natural language processing tasks"**
   - Technical ML focus
   - Theory and Implementation features

4. **"Developing a recommendation system using collaborative filtering and matrix factorization algorithms"**
   - Technical ML emphasis
   - Implementation and Architecture focus

## Privacy & Security
5. **"Building a privacy-preserving social network where user data never leaves their device"**
   - Strong Privacy & Security detection
   - Architecture and Privacy Focus scores

6. **"Implementing end-to-end encryption and differential privacy for user communications"**
   - Very high Privacy & Security weight
   - Security-focused content analysis

7. **"Creating a decentralized platform with zero-knowledge proofs to protect user identities"**
   - Privacy & Security + Technical ML
   - Advanced privacy concepts

## Social & Network
8. **"Designing a social media platform that uses federated learning to personalize content while keeping user data private"**
   - Mix of Social & Network and Privacy themes
   - Architecture and Implementation focus

9. **"Building a community-driven recommendation system that learns from user interactions"**
   - Social & Network emphasis
   - Collaborative learning aspects

10. **"Creating a platform for connecting researchers working on machine learning and data privacy"**
    - Technical + Social blend
    - Multiple topic weights

## Business & Strategy
11. **"Developing a business strategy for deploying federated learning solutions in healthcare settings"**
    - Business & Strategy focus
    - Practical implementation concerns

12. **"Planning an enterprise AI platform that balances model accuracy with data privacy regulations"**
    - Business + Privacy themes
    - Architecture and strategy

## Academic & Research
13. **"Researching novel approaches to federated optimization with non-IID data distributions"**
    - Strong Theory focus
    - Technical ML and academic content

14. **"Studying the convergence properties of federated averaging algorithms in heterogeneous environments"**
    - Very theoretical
    - High Theory score

## Mixed Topics
15. **"I love working on distributed systems, especially those that prioritize user privacy and security"**
    - Balanced Technical + Privacy
    - Good test for topic distribution

16. **"Building ML models for social networks that respect user privacy through federated learning techniques"**
    - All three main topics present
    - Comprehensive feature analysis

## Edge Cases
17. **"AI and privacy"**
    - Short input test
    - Should still detect both topics

18. **"How does federated learning work in practice for recommendation systems?"**
    - Question format
    - Technical + Implementation focus

19. **"Creating a secure, scalable, privacy-preserving machine learning platform for social applications"**
    - Many keywords packed in
    - Should show balanced weights

20. **"Graph neural networks for social recommendation with differential privacy guarantees"**
    - Very technical + privacy
    - Advanced ML concepts

## Real-World Use Cases
21. **"Our startup is building a federated learning platform for personalized content recommendations in social apps"**
    - Business + Technical + Social
    - Startup context

22. **"Implementing on-device machine learning for next-word prediction that learns from user typing patterns privately"**
    - Privacy + Implementation
    - Practical application

23. **"Designing a collaborative filtering system that uses federated learning to recommend products without accessing user purchase history directly"**
    - Privacy + Recommendation focus
    - E-commerce application

## Prompt Categories Summary

### High Technical ML Expected:
- Prompts 1, 2, 3, 4, 13, 14, 20

### High Privacy & Security Expected:
- Prompts 5, 6, 7, 11, 12

### High Social & Network Expected:
- Prompts 8, 9, 10, 21

### High Business & Strategy Expected:
- Prompts 11, 12, 21

### Balanced/Mixed Topics:
- Prompts 15, 16, 19, 22, 23

### Edge Cases:
- Prompts 17 (very short), 18 (question format)

## Testing Strategy

1. **Start with simple prompts** (1, 5, 17) to see basic topic detection
2. **Test technical depth** (3, 4, 20) to verify ML concept recognition
3. **Test privacy focus** (6, 7) to check security detection
4. **Test mixed topics** (15, 16, 19) to see balanced analysis
5. **Test edge cases** (17, 18) to ensure robustness
6. **Test real-world scenarios** (21, 22, 23) for practical applications

Each prompt should return:
- Topic Distribution with percentages (should sum to ~100%)
- Content Features with normalized scores (0-100%)
- Cluster assignments (0, 1, or 2 based on dominant topic)

