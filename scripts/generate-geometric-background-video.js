#!/usr/bin/env node

/**
 * Script para gerar vídeo animado do background geométrico Art Deco usando Veo 3
 *
 * Uso: npm run generate:geometric-bg-video
 */

require("dotenv").config({ path: ".env.local" });

const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");
const path = require("path");

const apiKey = process.env.GOOGLE_API_KEY;

if (!apiKey) {
  console.error("❌ Erro: GOOGLE_API_KEY não configurada");
  console.error("Defina: export GOOGLE_API_KEY=sua-chave-do-google");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

const videoPrompt = {
  name: "geometric-art-deco-bg-animated",
  prompt: `Animated video: Sophisticated Art Deco geometric background with flowing lines and elegant curves.

Animation requirements:
- Smooth, continuous movement throughout - elegant flowing motion
- Geometric shapes (hexagons, circles, elegant curves) subtly animate and transition
- Elegant flowing lines that seem to float and morph gracefully
- Color palette: teal (#0F8B8D), deep navy blue (#002355), cream white, with subtle gold/bronze accents
- Metallic golden elements have subtle glowing effects and smooth transitions
- Wave-like patterns flow gently across the composition
- Circular elements rotate or pulse subtly
- All movement is graceful, luxurious, and sophisticated - NO harsh or jarring animations
- Everything moves together in one cohesive, flowing motion
- Right side (40%) remains clear for text overlay
- Smooth camera pan or subtle zoom creating depth
- All transitions are seamless and elegant

Technical:
- Duration: 6-8 seconds
- Continuous loop friendly
- 4K quality (3840x2160 or 1920x1080)
- 30-60 fps smooth animation
- Style: Contemporary Art Deco luxury fintech
- Mood: Premium, elegant, trustworthy, sophisticated

The video should feel like watching a living, breathing luxury interface - all elements moving together in harmony.`,
};

async function generateBackgroundVideo() {
  try {
    console.log(`\n🎬 Gerando vídeo animado: ${videoPrompt.name}...`);

    const model = genAI.getGenerativeModel({
      model: "veo-3",
    });

    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: videoPrompt.prompt,
            },
          ],
        },
      ],
    });

    const result = response.response;

    if (!result.candidates || result.candidates.length === 0) {
      console.error(`❌ Erro ao gerar ${videoPrompt.name}: sem resposta`);
      return null;
    }

    const candidate = result.candidates[0];
    if (!candidate.content.parts || candidate.content.parts.length === 0) {
      console.error(`❌ Erro ao gerar ${videoPrompt.name}: sem conteúdo`);
      return null;
    }

    const part = candidate.content.parts[0];

    // Salvar vídeo
    const outputDir = path.join(__dirname, "../public/backgrounds");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputFile = path.join(outputDir, `${videoPrompt.name}.mp4`);

    // Se for base64, salvar como arquivo
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outputFile, buffer);
      console.log(`✅ Vídeo salvo: ${outputFile}`);
      console.log(`📁 Caminho relativo: public/backgrounds/${videoPrompt.name}.mp4`);
      return outputFile;
    } else if (part.text) {
      // Se for URL, salvar referência
      console.log(`✅ URL do vídeo: ${part.text}`);
      const urlFile = path.join(outputDir, `${videoPrompt.name}-url.txt`);
      fs.writeFileSync(urlFile, part.text);
      console.log(`📁 URL salva em: ${urlFile}`);
      return part.text;
    }

    return null;
  } catch (error) {
    console.error(`❌ Erro ao gerar ${videoPrompt.name}:`, error.message);
    return null;
  }
}

async function main() {
  console.log(
    "🎬 JusCash Geometric Art Deco Background Video Generator (Veo 3)"
  );
  console.log("===========================================================\n");

  const result = await generateBackgroundVideo();

  if (result) {
    console.log("\n✅ Geração de vídeo concluída com sucesso!");
    console.log("\n💡 Próximos passos:");
    console.log("   1. Integrar vídeo ao hero-section como background animado");
    console.log("   2. Usar <video> tag com autoplay, muted, loop");
    console.log("   3. Adicionar fallback para imagem estática");
    console.log("   4. Otimizar para diferentes resoluções de tela");
  } else {
    console.log("\n❌ Falha na geração. Verifique a API key e tente novamente.");
  }
}

main();
