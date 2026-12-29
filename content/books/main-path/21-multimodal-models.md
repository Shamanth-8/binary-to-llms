# Lesson M21: Beyond text: multimodal models

**Era:** 2021 to today · **Time to read:** about 30 minutes

## What you'll learn

- What "multimodal" means and why it matters
- How an image becomes tokens a transformer can read (Vision Transformers)
- CLIP and DALL-E, and how diffusion models generate images
- Vision-language models that can "see" and answer questions about pictures
- Speech: Whisper, voice assistants, and talking to AI in real time
- Video generation, deepfakes, and how watermarking tries to help

---

## 1. What "multimodal" means

A **modality** is a type of data: text, images, audio, video, and so on. Early LLMs were **text in, text out**. A **multimodal** model can take in, or produce, more than one modality.

| Direction | Example task | Example systems |
|---|---|---|
| Image to text | "What's in this photo?", read a receipt, explain a chart | GPT-4 with vision, Gemini, Claude |
| Text to image | "A cat wearing a cricket helmet, watercolour" | DALL-E, Stable Diffusion, Midjourney |
| Audio to text | Transcribe a lecture, subtitles | Whisper |
| Text to audio | Read an answer aloud (text-to-speech, TTS) | Many TTS models |
| Text to video | Generate a short clip from a description | Sora, Google's Veo |

The real world is not only text. Doctors look at scans, shops sell products from photos, and most Indian users are happy to send a voice note instead of typing. Multimodal models open all of that up.

## 2. How an image becomes tokens

In Lesson 17 you saw that an LLM reads **tokens**. How do you turn a picture into tokens?

The **Vision Transformer (ViT)**, from Google researchers in **2020**, gave a simple answer. Its paper title says it: *"An Image is Worth 16x16 Words."*

1. Cut the image into small square **patches** (for example 16 x 16 pixels each).
2. Flatten each patch into a list of numbers and pass it through a small layer to get a vector, just like a word embedding.
3. Add **position information** so the model knows where each patch was.
4. Feed the sequence of patch vectors into a normal transformer.

```
224 x 224 image  ->  14 x 14 grid of 16x16 patches  ->  196 "image tokens"  ->  transformer
```

```python
# Rough idea in NumPy: cut an image into 16x16 patches
import numpy as np
img = np.random.rand(224, 224, 3)              # height, width, colour channels
p = 16
patches = img.reshape(224 // p, p, 224 // p, p, 3).swapaxes(1, 2).reshape(-1, p * p * 3)
print(patches.shape)                            # (196, 768): 196 patches, 768 numbers each
```

Once images are tokens, the same transformer machinery from Lesson 16 can handle them. Audio works in a similar way: the sound is turned into a picture-like **spectrogram** (frequencies over time) or into audio tokens, then fed in.

## 3. CLIP and DALL-E (January 2021)

On **5 January 2021**, OpenAI announced two models together:

- **CLIP** learned to match images with their captions. It was trained on hundreds of millions of image and text pairs collected from the internet. It puts images and text into the **same embedding space** (Lesson 19), so a photo of a dog and the words "a photo of a dog" land close together. That lets you search images with text, or classify images into categories it was never specifically trained on ("zero-shot" classification).
- **DALL-E** generated images from text prompts. The results were small and often odd, but the idea was startling. **DALL-E 2** (April 2022) produced far more realistic images.

CLIP-style text and image embeddings became a building block for many later image generators.

## 4. Diffusion models: how image generators work

Most modern image generators are **diffusion models**. The core idea is surprisingly simple:

1. **Training:** take real images and add random noise to them, step by step, until they are pure static. Train a neural network to **undo one small step of noise** at a time.
2. **Generating:** start from pure random noise and run the denoiser many times. Step by step, an image appears out of the static.
3. **Guiding with text:** the denoiser also gets your prompt (as an embedding), so it removes noise in a direction that matches "a temple in Hampi at sunset".

Key moments:

| Year | Milestone |
|---|---|
| 2020 | Research papers show diffusion models can make high-quality images |
| 2022 (summer) | **Midjourney** opens to the public through Discord and becomes popular with artists and designers |
| Aug 2022 | **Stable Diffusion** (Stability AI with academic partners) releases its **weights openly**, so anyone with a decent GPU can generate images at home |

Stable Diffusion was efficient because it runs diffusion in a compressed **latent space** instead of on full-size pixels. Its open release started a huge community of fine-tuned models and tools.

## 5. Vision-language models: AI that can "see"

A **vision-language model (VLM)** takes an image (or several) plus text and answers in text. Typical recipe: an image encoder (often ViT-like) turns the picture into tokens, and those tokens are fed into an LLM alongside your prompt.

- **GPT-4** (March 2023) was announced with image input; OpenAI rolled out vision to ChatGPT users later in 2023.
- **Gemini** (Google, December 2023) was presented as **built multimodal from the start**, trained on text, images, audio and video together rather than bolting vision onto a text model.
- Since then, image input has become a normal feature of the major assistants, and open-weight VLMs exist too (Lesson 23).

What VLMs are good at today:

- Reading screenshots, charts, handwritten notes, forms and receipts
- Describing photos, including for blind and low-vision users
- Answering questions about a diagram or a UI ("why is this button misaligned?")

Where they still slip: exact counting, small text in low-resolution images, precise measurements, and confidently describing things that are not in the picture (visual hallucination).

```python
# Shape of a typical vision API call (details differ by provider)
messages = [{
    "role": "user",
    "content": [
        {"type": "image", "source": "receipt.jpg"},
        {"type": "text", "text": "List each item and its price as a table."},
    ],
}]
```

## 6. Speech: Whisper and voice assistants

- **Whisper** (OpenAI, **September 2022**) is a speech recognition model trained on a very large amount of multilingual audio from the web. OpenAI released it **openly**, and it handles many languages, including Hindi and several other Indian languages (accuracy varies by language and accent). It is a common choice for transcription projects.
- **Older voice assistants** (Siri 2011, Alexa 2014, Google Assistant 2016) mostly used a pipeline of separate parts with fixed skills.
- **The LLM-era pipeline** is: speech-to-text (like Whisper) → LLM → text-to-speech. It works, but each step adds delay.
- **Speech-to-speech models** process audio more directly, so they can respond quickly, be interrupted mid-sentence, and pick up tone. OpenAI's voice mode in 2024 popularised this style of real-time conversation.

```python
# Transcribe audio with the open-source Whisper package (pip install openai-whisper)
import whisper
model = whisper.load_model("base")
result = model.transcribe("lecture.mp3")
print(result["text"])
```

## 7. Video generation

Video is much harder than images: every frame must look right **and** stay consistent over time (the same face, the same lighting, objects that don't melt).

- **Sora** (OpenAI) was **announced in February 2024** with minute-long sample clips that surprised many people. It was released to the public later.
- Google (Veo) and several other companies, including Chinese labs, also build video generators.
- Clips are still mostly short, and physics and hands can still look wrong, but quality improves quickly.

## 8. Deepfakes and watermarking

The same tools that make art also make **deepfakes**: realistic fake images, audio or video of real people. Risks include fraud (a cloned voice of a "boss" asking for a money transfer), scams, harassment, and political misinformation.

Defences being tried:

- **Watermarking:** hiding a signal inside generated content that a detector can find later. Google's **SynthID** is one example.
- **Content credentials (C2PA):** an industry standard for attaching signed information about where a photo or video came from and how it was edited.
- **Detection models** that try to spot fakes, though this is an arms race and detectors are far from perfect.
- **Platform rules and laws** that require labelling AI-generated content.

Practical habit: treat a surprising video or voice message as unverified until you confirm it another way, for example by calling the person back on a number you already know.

## 9. Why this matters for you

- Many real jobs mix modalities: document AI (invoices, KYC forms), e-commerce image search, call-centre speech analytics, medical imaging.
- A good portfolio project: transcribe Kannada or Hindi audio with Whisper, then summarise it with an LLM, and measure where it fails.
- Know the vocabulary (patches, embeddings, diffusion, VLM, ASR, TTS) so you can read job descriptions and papers with confidence.

---

## Key terms

- **Modality / multimodal**: type of data (text, image, audio, video) / a model that handles more than one
- **Vision Transformer (ViT) / patch**: a transformer that reads images as a sequence of small square patches
- **CLIP**: a model that maps images and text into the same embedding space
- **Diffusion model**: generates images by removing noise step by step, guided by a prompt
- **Latent space**: a compressed representation that a model works in
- **Vision-language model (VLM)**: takes images and text in, gives text out
- **ASR / TTS**: automatic speech recognition (speech to text) / text-to-speech
- **Deepfake / watermark / C2PA**: realistic fake media / a hidden signal marking content as generated / a standard for content origin information

## Check yourself

1. How does a Vision Transformer turn a 224 x 224 image into tokens?
2. In your own words, how does a diffusion model turn random noise into a picture?
3. What did Gemini's "built multimodal" approach do differently from adding vision to a text-only model?
4. Name two ways people are trying to deal with deepfakes, and one reason detection alone isn't enough.

**Previous:** [Lesson 20](20-tool-use-and-agents.md) · **Next:** [Lesson 22: Coding agents and vibe coding](22-coding-agents-and-vibe-coding.md)
