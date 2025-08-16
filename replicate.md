Run this model in Node.js with one line of code:

npx create-replicate --model=qwen/qwen-image

or set up a project from scratch
Install Replicate’s Node.js client library:
npm install replicate

Copy
Set the REPLICATE_API_TOKEN environment variable:
export REPLICATE_API_TOKEN=r8_fPY**********************************

Visibility

Copy
This is your Default API token. Keep it to yourself.

Import and set up the client:
import Replicate from "replicate";
import fs from "node:fs";

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

Copy
Run qwen/qwen-image using Replicate’s API. Check out the model's schema for an overview of inputs and outputs.

const input = {
  prompt: "Bookstore window display. A sign displays “New Arrivals This Week”. Below, a shelf tag with the text “Best-Selling Novels Here”. To the side, a colorful poster advertises “Author Meet And Greet on Saturday” with a central portrait of the author. There are four books on the bookshelf, namely “The light between worlds” “When stars are scattered” “The slient patient” “The night circus”",
  go_fast: true,
  guidance: 4,
  image_size: "optimize_for_quality",
  lora_scale: 1,
  aspect_ratio: "16:9",
  output_format: "webp",
  enhance_prompt: false,
  output_quality: 80,
  negative_prompt: " ",
  num_inference_steps: 50
};

const output = await replicate.run("qwen/qwen-image", { input });

// To access the file URL:
console.log(output[0].url()); //=> "http://example.com"

// To write the file to disk:
fs.writeFile("my-image.png", output[0]);

## Basic model info

Model name: qwen/qwen-image
Model description: An image generation foundation model in the Qwen series that achieves significant advances in complex text rendering.


## Model inputs

- prompt (required): Prompt for generated image (string)
- enhance_prompt (optional): Enhance the prompt with positive magic. (boolean)
- negative_prompt (optional): Negative prompt for generated image (string)
- aspect_ratio (optional): Aspect ratio for the generated image (string)
- image_size (optional): Image size for the generated image (string)
- go_fast (optional): Run faster predictions with additional optimizations. (boolean)
- num_inference_steps (optional): Number of denoising steps. Recommended range is 28-50, and lower number of steps produce lower quality outputs, faster. (integer)
- guidance (optional): Guidance for generated image. Lower values can give more realistic images. Good values to try are 2, 2.5, 3 and 3.5 (number)
- seed (optional): Random seed. Set for reproducible generation (integer)
- output_format (optional): Format of the output images (string)
- output_quality (optional): Quality when saving the output images, from 0 to 100. 100 is best quality, 0 is lowest quality. Not relevant for .png outputs (integer)
- disable_safety_checker (optional): Disable safety checker for generated images. (boolean)
- lora_weights (optional): Load LoRA weights. Supports arbitrary .safetensors URLs from the Internet (for example, 'https://huggingface.co/Viktor1717/scandinavian-interior-style1/resolve/main/my_first_flux_lora_v1.safetensors') (string)
- lora_scale (optional): Determines how strongly the main LoRA should be applied. (number)


## Model output schema

{
  "type": "array",
  "items": {
    "type": "string",
    "format": "uri"
  },
  "title": "Output"
}

If the input or output schema includes a format of URI, it is referring to a file.


## Example inputs and outputs

Use these example outputs to better understand the types of inputs the model accepts, and the types of outputs the model returns:

### Example (https://replicate.com/p/q75tcckzasrm80crerxscfah0r)

#### Input

```json
{
  "prompt": "A man in a suit is standing in front of the window, looking at the bright moon outside the window. The man is holding a yellowed paper with handwritten words on it: “A lantern moon climbs through the silver night, Unfurling quiet dreams across the sky, Each star a whispered promise wrapped in light, That dawn will bloom, though darkness wanders by.” There is a cute cat on the windowsill.
s",
  "go_fast": true,
  "guidance": 4,
  "aspect_ratio": "16:9",
  "output_format": "webp",
  "output_quality": 80,
  "num_inference_steps": 50
}
```

#### Output

```json
[
  "https://replicate.delivery/xezq/zjUG6jUHJJ7eSKgV397UUf7K6po7NPujMU34kGjJ9znnaqHVA/out-0.webp"
]
```


## Model readme

> ## Introduction
> 
> We are thrilled to release **Qwen-Image**, an image generation foundation model in the Qwen series that achieves significant advances in **complex text rendering** and **precise image editing**. Experiments show strong general capabilities in both image generation and editing, with exceptional performance in text rendering, especially for Chinese.
> 
> ![](https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/bench.png#center)
> 
> ## News
> - 2025.08.04: We released the [Technical Report](https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/Qwen_Image.pdf) of Qwen-Image!
> - 2025.08.04: We released Qwen-Image weights! Check at [huggingface](https://huggingface.co/Qwen/Qwen-Image) and [Modelscope](https://modelscope.cn/models/Qwen/Qwen-Image)!
> - 2025.08.04: We released Qwen-Image! Check our [blog](https://qwenlm.github.io/blog/qwen-image) for more details!
> 
> 
> ## Showcase
> 
> One of its standout capabilities is high-fidelity text rendering across diverse images. Whether it’s alphabetic languages like English or logographic scripts like Chinese, Qwen-Image preserves typographic details, layout coherence, and contextual harmony with stunning accuracy. Text isn’t just overlaid—it’s seamlessly integrated into the visual fabric.
> 
> ![](https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/s1.jpg#center)
> 
> Beyond text, Qwen-Image excels at general image generation with support for a wide range of artistic styles. From photorealistic scenes to impressionist paintings, from anime aesthetics to minimalist design, the model adapts fluidly to creative prompts, making it a versatile tool for artists, designers, and storytellers.
> 
> ![](https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/s2.jpg#center)
> 
> When it comes to image editing, Qwen-Image goes far beyond simple adjustments. It enables advanced operations such as style transfer, object insertion or removal, detail enhancement, text editing within images, and even human pose manipulation—all with intuitive input and coherent output. This level of control brings professional-grade editing within reach of everyday users.
> 
> ![](https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/s3.jpg#center)
> 
> But Qwen-Image doesn’t just create or edit—it understands. It supports a suite of image understanding tasks, including object detection, semantic segmentation, depth and edge (Canny) estimation, novel view synthesis, and super-resolution. These capabilities, while technically distinct, can all be seen as specialized forms of intelligent image editing, powered by deep visual comprehension.
> 
> ![](https://qianwen-res.oss-cn-beijing.aliyuncs.com/Qwen-Image/s4.jpg#center)
> 
> Together, these features make Qwen-Image not just a tool for generating pretty pictures, but a comprehensive foundation model for intelligent visual creation and manipulation—where language, layout, and imagery converge.
> 
> 
> ## License Agreement
> 
> Qwen-Image is licensed under Apache 2.0. 
> 
> ## Citation
> 
> We kindly encourage citation of our work if you find it useful.
> 
> ```bibtex
> @article{qwen-image,
>     title={Qwen-Image Technical Report}, 
>     author={Qwen Team},
>     journal={arXiv preprint},
>     year={2025}
> }
> ```

