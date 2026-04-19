#!/usr/bin/env node

/**
 * Script para gerar vídeo animado hero do JusCash usando Veo 3
 *
 * Uso: npm run generate:hero-video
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

// Conceitos de vídeo para gerar
const videoPrompts = [
  {
    name: "fluxo-financeiro-legal-animado",
    prompt:
      "Animated video: Professional dashboard with ascending charts and KPI metrics in the center. Brazilian currency notes and coins flow in circular motion around the dashboard. A lawyer silhouette reviews documents on the right. Soft camera pan across the scene. Charts grow taller, metrics change colors smoothly. Financial flows pulse with energy. Duration: 4 seconds. Style: clean, corporate, sophisticated. Colors: blues, greens, metallic accents. 4K quality.",
  },
  {
    name: "crescimento-confianca-animado",
    prompt:
      "Animated video: Confident lawyer in business attire holding a tablet with financial charts. 3D graphs ascend smoothly in the background. Brazilian currency rains down gently around the figure. Law firm buildings visible, softly blurred. Smooth camera pan. Elements animate: graphs grow, coins fall, tablet glows. Duration: 4 seconds. Style: modern, energetic, trustworthy. Colors: professional blue, success green, gold accents. 4K quality.",
  },
];

async function generateVideo(videoPrompt) {
  try {
    console.log(`\n🎬 Gerando vídeo: ${videoPrompt.name}...`);

    const model = genAI.getGenerativeModel({
      model: "veo-3.1-fast-generate-preview",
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
    const outputDir = path.join(__dirname, "../public/hero-videos");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputFile = path.join(outputDir, `${videoPrompt.name}.mp4`);

    // Se for base64, salvar como arquivo
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outputFile, buffer);
      console.log(`✅ Vídeo salvo: ${outputFile}`);
      return outputFile;
    } else if (part.text) {
      // Se for URL, apenas log
      console.log(`✅ URL do vídeo: ${part.text}`);
      // Salvar URL em arquivo de referência
      const urlFile = path.join(outputDir, `${videoPrompt.name}-url.txt`);
      fs.writeFileSync(urlFile, part.text);
      return part.text;
    }

    return null;
  } catch (error) {
    console.error(`❌ Erro ao gerar ${videoPrompt.name}:`, error.message);
    return null;
  }
}

async function main() {
  console.log("🎬 JusCash Hero Video Generator (Veo 3)");
  console.log("========================================\n");

  for (const videoPrompt of videoPrompts) {
    await generateVideo(videoPrompt);
  }

  console.log("\n✅ Geração de vídeos concluída!");
  console.log("📁 Vídeos salvos em: public/hero-videos/");
  console.log(
    "\n💡 Dica: Integre os vídeos no site com scroll-triggered play:"
  );
  console.log(
    "   - Use Intersection Observer API para detectar scroll"
  );
  console.log(
    "   - Reproduza video ao entrar na viewport"
  );
  console.log(
    "   - Use <video> tag com autoplay e muted para loops contínuos"
  );
}

main();
