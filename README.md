 Smart Crop Advisory System
> An AI-powered mobile platform that gives small and marginal farmers personalized crop advice, real-time pest detection, weather alerts, and market prices — in their own language, on their phone, in their field.



---

##  Problem Statement

 Most small and marginal farmers in India depend on traditional practices and informal advice for crop selection, pest control, and fertilizer use due to the lack of personalized, real-time agricultural guidance. This results in:

- Low productivity and high input costs
- Environmental damage from excessive chemical usage
- Language barriers and low digital literacy blocking access to modern agri-tech

**Goal:** Build an intelligent, multilingual advisory system that helps farmers make informed decisions, improve yields, reduce costs, and promote sustainable farming.

---

##  Objectives

1. Develop an AI-powered decision support system for personalized crop advisory based on soil type, weather, and crop history
2. Assist farmers in selecting suitable crops and fertilizers to reduce costs and improve yield
3. Enable early detection of crop diseases and pests using image-based ML (the **Pestopia** module)
4. Provide real-time weather alerts and market price information for timely decisions
5. Overcome language and literacy barriers through multilingual and voice-based interaction
6. Promote eco-friendly farming by minimizing chemical overuse
7. Create a scalable platform supporting government agencies, NGOs, and agri-tech initiatives

---

##  Pestopia — Pest Detection Module

The core AI component of this system. Given a photo of a crop, Pestopia identifies the pest and recommends the appropriate pesticide.

### Dataset
| Property | Value |
|---|---|
| Total Images | 55,864 |
| Pest Classes | 132 |
| Avg Images / Class | 423.2 |
| Train Split | 44,690 images |
| Validation Split | 5,587 images |
| Test Split | 5,587 images |

### Model
| Property | Value |
|---|---|
| Backbone | `tf_efficientnetv2_s` (via TIMM) |
| Input Resolution | 384 × 384 px |
| Total Parameters | 20,904,660 |
| GPU | NVIDIA Tesla T4 |
| Framework | PyTorch 2.10.0+cu128 |

### Custom Classification Head
```
BatchNorm1d(in_features)
→ Dropout(0.3)
→ Linear(in_features → 512)
→ SiLU
→ BatchNorm1d(512)
→ Dropout(0.15)
→ Linear(512 → 132)
```

### Training Strategy

**Phase 1 — Head Only (5 epochs)**
| Epoch | Train Loss | Train Acc | Val Acc | Val Top-5 |
|---|---|---|---|---|
| 1/5 | 4.4170 | 23.54% | 45.91% | 74.78% |
| 3/5 | 3.4235 | 41.48% | 54.59% | 80.60% |
| 5/5 | 3.1014 | 49.07% | 59.03% | 83.37% |

**Phase 2 — Full Fine-Tune (Stage A, best epochs)**
| Epoch | Train Loss | Train Acc | Val Acc | Val Top-5 |
|---|---|---|---|---|
| A-01 | 1.6835 | 55.89% | 64.92% | 87.86% |
| A-05 | 0.8432 | 71.61% | 71.04% | 92.57% |
| A-11 | 0.3826 | 83.67% | 75.25% | 93.61% |
| **A-17 (Best)** | **0.2263** | **89.28%** | **76.41%** | **94.00%** |

### Final Results
| Metric | Score |
|---|---|
| ✅ Best Validation Accuracy | **76.41%** |
| ✅ Test Accuracy (5-run TTA) | **76.84%** |
| ✅ Test Top-5 Accuracy (TTA) | **94.22%** |

### Sample Inference Results
| True Class | Top Prediction | Confidence | Pesticide Recommendation |
|---|---|---|---|
| peach borer | peach borer | 100.00% | Chlorpyrifos, Imidacloprid, Lambda-cyhalothrin |
| Lycorma delicatula | Lycorma delicatula | 99.76% | Dinotefuran, Imidacloprid, Thiamethoxam |
| aphids | aphids | 98.05% | Imidacloprid, Acetamiprid, Thiamethoxam |
| white backed plant hopper | white backed plant hopper | 97.75% | Imidacloprid, Thiamethoxam, Chlorpyrifos |
| Miridae | Miridae | 96.09% | Buprofezin, Clothianidin, Imidacloprid |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────┐
│           Flutter Mobile App                │
│   (Voice Input · Multilingual · Camera)     │
└──────────────────┬──────────────────────────┘
                   │ REST API
┌──────────────────▼──────────────────────────┐
│         Flask / FastAPI Backend             │
│  /pest-detect  /crop-recommend              │
│  /weather-alert  /market-price              │
└──┬──────────┬──────────┬────────────────────┘
   │          │          │
┌──▼──┐  ┌───▼───┐  ┌───▼──────────────────┐
│ DB  │  │AI/ML  │  │  External APIs        │
│Mongo│  │Engine │  │  OpenWeather          │
│+PG  │  │PyTorch│  │  Mandi (Govt)         │
└─────┘  └───────┘  │  Google Speech & TTS  │
                    └──────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Flutter / React Native | Mobile app interface |
| Backend | Flask / FastAPI (Python) | Core logic & REST APIs |
| Database | MongoDB + PostgreSQL | User, crop & advisory data |
| AI/ML Engine | TensorFlow / PyTorch + TIMM | Pest classification, crop recommendation |
| Image Processing | OpenCV + Albumentations | Augmentation & preprocessing |
| NLP Engine | spaCy / Hugging Face | Farmer query understanding |
| Voice Interface | Google Speech API + TTS | Multilingual voice I/O |
| Weather | OpenWeather API | Real-time weather forecasting |
| Market Data | Government Mandi APIs | Crop price information |
| Deployment | AWS / Google Cloud (Docker) | Scalable cloud hosting |

---

## 🖥️ Hardware Requirements

| Component | Specification |
|---|---|
| Development System | Intel i5 / AMD Ryzen 5 or higher |
| RAM | Minimum 8 GB (16 GB recommended for ML) |
| Storage | 256 GB SSD or higher |
| GPU (Optional) | NVIDIA GTX 1650+ for CNN training |
| Cloud Server | 2 vCPU, 4 GB RAM (AWS / GCP / Azure) |
| Mobile Device | Android smartphone with camera |
| Connectivity | 3G / 4G / Wi-Fi |

---

## ⚙️ Installation & Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/smart-crop-advisory.git
cd smart-crop-advisory

# 2. Install Python dependencies
pip install -r requirements.txt

# 3. Install ML-specific packages
pip install timm albumentations torch torchvision

# 4. Run the backend
cd backend
uvicorn main:app --reload

# 5. Run the mobile app (Flutter)
cd mobile
flutter pub get
flutter run
```

---

## 🗂️ Project Structure

```
smart-crop-advisory/
│
├── backend/                  # FastAPI backend
│   ├── main.py
│   ├── pest_detect.py        # Pestopia inference pipeline
│   ├── crop_recommend.py
│   └── requirements.txt
│
├── ml/
│   ├── pestopia-rs.ipynb     # Pest detection training notebook
│   ├── checkpoints/          # Saved model weights
│   ├── class_to_idx.json
│   ├── idx_to_class.json
│   └── pest_to_pesticides.json
│
├── mobile/                   # Flutter app
│   ├── lib/
│   └── pubspec.yaml
│
├── datasets/
│   ├── Pest_Dataset/         # 55,864 images, 132 classes
│   └── Pesticides.csv        # 132 pests × pesticide mapping
│
└── README.md
```

---

## 📊 Augmentation Pipeline (Training)

```python
A.RandomResizedCrop(384, scale=(0.7, 1.0))
A.HorizontalFlip(p=0.5)
A.VerticalFlip(p=0.2)
A.ShiftScaleRotate(shift=0.1, scale=0.15, rotate=30, p=0.5)
A.OneOf([GaussianBlur, MotionBlur, MedianBlur], p=0.3)
A.OneOf([RandomBrightnessContrast, HueSaturationValue, CLAHE], p=0.5)
A.CoarseDropout(max_holes=8, max_height=32, max_width=32, p=0.3)
A.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
```

---

## 🔮 Future Work

- [ ] Expand pest database beyond 132 categories
- [ ] Integrate drone-captured aerial imagery for large-area field monitoring
- [ ] Add dosage calculators based on crop growth stage and field size
- [ ] Offline mode with cached model weights for low-connectivity areas
- [ ] Field trials to measure real-world impact on farmer income and input costs
- [ ] Integration with PM-KISAN beneficiary records and crop insurance schemes

---

## 📄 References

1. S. P. Mohanty, D. P. Hughes, and M. Salathé, "Using deep learning for image-based plant disease detection," *Frontiers in Plant Science*, vol. 7, 2016.
2. NABARD, *Status of Indian Agriculture Report 2022*, Mumbai, India, 2022.
3. FAO, *Digital Agriculture and Rural Transformation*, Rome, Italy, 2021.
4. M. Tan and Q. V. Le, "EfficientNetV2: Smaller models and faster training," *ICML*, 2021.

---

## 📜 License

This project was developed as part of the **CSE7101 Capstone Project** at Presidency University, Bengaluru, under the guidance of Ms. Anupama M Patil.

---

<p align="center">Made with ❤️ for Indian farmers · Presidency University · 2024–25</p>
