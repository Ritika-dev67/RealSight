RealSight AI: Deepfake Detection System

An AI-powered deepfake detection system designed to identify potentially manipulated images and videos using deep learning and computer vision techniques.

Overview

RealSight is a deep learning-based application that analyzes digital images and videos to classify them as Real or Fake. The system uses computer vision techniques and trained neural network models to extract visual features and identify potential signs of facial manipulation.

The project explores the application of deep learning in digital media verification and aims to make deepfake detection more accessible through a user-facing interface.

Key Features

Image Deepfake Detection: Analyzes uploaded images and predicts whether they are real or manipulated.

Video Deepfake Detection: Processes video input and evaluates extracted frames for potential manipulation.

Deep Learning-Based Classification: Uses trained neural network models to distinguish between real and fake media.

Prediction Results: Displays the model's classification and prediction confidence, where supported by the interface.

User-Friendly Interface: Provides an interface for submitting media and viewing detection results.

Technology Stack

Category

Technologies

Programming Language

Python

Deep Learning

PyTorch

Computer Vision

OpenCV

Image Classification

ResNet18


Model Evaluation

Scikit-learn

Version Control

Git, GitHub

System Workflow

Media Upload: The user submits an image or video through the application interface.

Preprocessing: The input is prepared using the required resizing, normalization, and frame extraction techniques.

Feature Extraction: The trained deep learning model extracts relevant visual features.

Classification: The model predicts whether the input is Real or Fake.

Result Display: The application displays the classification result and associated confidence, if implemented.

Model Performance

Evaluated on a test set of 160 samples:

Accuracy	Precision	Recall	F1-Score
91.88%	100.00%	83.75%	91.16%

Treating Fake as the positive class, no real sample in this test set was flagged as fake, but 16.25% of fake samples were missed.

Results apply to this test set only. Performance may differ on other datasets and on unseen manipulation techniques.

Getting Started
1. Clone the repository
bash
git clone https://github.com/Ritika-dev67/RealSight.git
cd RealSight
2. Create and activate a virtual environment
bash
python -m venv venv
bash
# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate
3. Install dependencies
bash
pip install -r requirements.txt
4. Configure
Set the dataset directory expected by training/train.py.
Place the trained model checkpoints in models/.
Check that the model paths match your application configuration.
5. Run

Run the prediction or application entry-point script included in the repository.

Project Structure
text
RealSight/
├── assets/
│   └── RealSight-frontend.png
├── training/
│   └── train.py
├── models/              # trained model checkpoints
├── requirements.txt
└── README.md

Limitations

Performance depends on the quality and diversity of the training data.
Compression, low resolution, lighting and motion blur can affect predictions.
The model may not generalize to manipulation techniques absent from training.
A Real/Fake prediction is a model's assessment, not proof of authenticity.

Roadmap
[ ] Improve generalization across deepfake generation techniques
[ ] Experiment with advanced CNNs and temporal feature extraction
[ ] Improve video-level reliability through better frame aggregation
[ ] Optimize inference speed and efficiency
[ ] Evaluate on diverse benchmark datasets
[ ] Add more detailed prediction insights to the fronten