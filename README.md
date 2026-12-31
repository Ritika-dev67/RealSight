VeriFace AI — Deepfake Detection System

An AI-powered deepfake detection system designed to identify potentially manipulated images and videos using deep learning and computer vision techniques.

Overview

VeriFace AI is a deep learning-based application that analyzes digital images and videos to classify them as Real or Fake. The system uses computer vision techniques and trained neural network models to extract visual features and identify potential signs of facial manipulation.

The project explores the application of deep learning in digital media verification and aims to make deepfake detection more accessible through a user-facing interface.

Application Preview

<!-- Replace the placeholder below with your frontend screenshot -->

<p align="center">   <img src="assets/veriface-frontend.png" alt="VeriFace AI Frontend Preview" width="850"/> </p>

<p align="center">   <em>VeriFace AI — Frontend Application Preview</em> </p>

To add your screenshot: Create an assets folder in your repository, upload your frontend screenshot, and name it veriface-frontend.png. The image will automatically appear here on GitHub.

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

The model was evaluated using a test dataset containing 160 samples.

Evaluation Metric

Result

Accuracy

91.88%

Precision

100.00%

Recall

83.75%

F1-Score

91.16%


These results represent the reported evaluation on the current test set. Performance may vary across datasets and unseen manipulation techniques.

Installation and Setup

1. Clone the repository

git clone https://github.com/Ritika-dev67/VerifaceAI.git
cd VerifaceAI

2. Create a virtual environment

python -m venv venv

3. Activate the environment

Windows:

venv\Scripts\activate

Linux / macOS:

source venv/bin/activate

4. Install dependencies

pip install -r requirements.txt

5. Configure the project

Configure the dataset directory according to the training script.

Ensure the required trained model checkpoints are available.

Verify the model paths and application configuration before running inference.

6. Run the application

Use the appropriate prediction or application entry-point script available in the repository.

Project Structure

VeriFaceAI/
│
├── assets/
│   └── veriface-frontend.png
│
├── training/
│   └── train.py
│
├── models/
│   └── [trained model checkpoints]
│
├── requirements.txt
├── README.md
└── [application and inference files]

Note: Update this structure to match the actual repository folders and filenames.

Limitations

Detection performance depends on the quality and diversity of the training dataset.

Compression, low resolution, lighting conditions, and motion blur may affect predictions.

The model may not generalize equally well to manipulation techniques absent from the training data.

A Real/Fake prediction is a model-based assessment, not definitive proof of authenticity.

Generalization to unseen datasets requires further evaluation.

Future Improvements

Improve generalization across different deepfake generation techniques.

Experiment with advanced CNN architectures and temporal feature extraction.

Improve video-level prediction reliability through frame-level analysis and aggregation.

Optimize inference speed and computational efficiency.

Expand evaluation using diverse benchmark datasets.

Enhance the frontend experience and provide more detailed prediction insights.
