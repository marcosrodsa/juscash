#!/usr/bin/env node

/**
 * Script para gerar background geométrico Art Deco/Luxury do JusCash usando Gemini
 *
 * Uso: npm run generate:geometric-bg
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

const backgroundConcept = {
  name: "geometric-art-deco-bg",
  prompt: `A sophisticated Art Deco geometric background for a fintech login page.

Design requirements:
- Elegant flowing lines and curves (NOT angular), characteristic of Art Deco style
- Abstract geometric shapes: hexagons, circles, swooshes, and organic curves
- Soft, luxurious composition with layered depth and dimensional elements
- Color palette: rich teal (#0F8B8D), deep navy blue (#002355), cream white, and subtle gold/bronze accents
- Golden/metallic elements for luxury feel: thin flowing lines, subtle glows, metallic textures
- Dynamic flowing movement throughout the composition - lines that seem to float and transition smoothly
- Very high contrast and refined aesthetic, suitable as background for a modern fintech dashboard login
- No harsh or angular lines - everything should curve elegantly with smooth transitions
- Cinematic, professional and highly polished appearance
- Subtle gradient transitions between colors, creating depth and sophistication
- Empty space on the right side (approximately 40% of width) for text overlay (login form area)
- Flowing forms that suggest natural motion and smooth transitions suitable for video animation
- Modern luxury aesthetic inspired by Stripe, Vercel, and high-end financial applications
- Premium fintech design language - trustworthy, elegant, dynamic yet sophisticated

Style: Contemporary Art Deco meets fintech luxury
Mood: Elegant, sophisticated, premium, trustworthy, dynamic
Aspect ratio: 16:9 (1920x1080)
Quality: Ultra high resolution, 4K+, photorealistic rendering`,
};

async function generateBackground() {
  try {
    console.log(`\n🎨 Gerando background: ${backgroundConcept.name}...`);

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-flash-image-preview",
    });

    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: backgroundConcept.prompt,
            },
          ],
        },
      ],
    });

    const result = response.response;

    if (!result.candidates || result.candidates.length === 0) {
      console.error(
        `❌ Erro ao gerar ${backgroundConcept.name}: sem resposta`
      );
      return null;
    }

    const candidate = result.candidates[0];
    if (!candidate.content.parts || candidate.content.parts.length === 0) {
      console.error(
        `❌ Erro ao gerar ${backgroundConcept.name}: sem conteúdo`
      );
      return null;
    }

    const part = candidate.content.parts[0];

    // Salvar imagem
    const outputDir = path.join(
      __dirname,
      "../public/backgrounds"
    );
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputFile = path.join(outputDir, `${backgroundConcept.name}.png`);

    // Se for base64, salvar como arquivo
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outputFile, buffer);
      console.log(`✅ Background salvo: ${outputFile}`);
      console.log(`📁 Caminho relativo: public/backgrounds/${backgroundConcept.name}.png`);
      return outputFile;
    } else if (part.text) {
      // Se for URL, salvar referência
      console.log(`✅ URL da imagem: ${part.text}`);
      const urlFile = path.join(outputDir, `${backgroundConcept.name}-url.txt`);
      fs.writeFileSync(urlFile, part.text);
      console.log(`📁 URL salva em: ${urlFile}`);
      return part.text;
    }

    return null;
  } catch (error) {
    console.error(
      `❌ Erro ao gerar ${backgroundConcept.name}:`,
      error.message
    );
    return null;
  }
}

async function main() {
  console.log("🎨 JusCash Geometric Art Deco Background Generator");
  console.log("==================================================\n");

  const result = await generateBackground();

  if (result) {
    console.log("\n✅ Geração concluída com sucesso!");
    console.log("\n💡 Próximos passos:");
    console.log("   1. Usar essa imagem como background estático");
    console.log("   2. Gerar versão animada com Veo 3: npm run generate:geometric-bg-video");
    console.log("   3. Integrar ao hero-section ou login page");
  } else {
    console.log("\n❌ Falha na geração. Verifique a API key e tente novamente.");
  }
}

main();
