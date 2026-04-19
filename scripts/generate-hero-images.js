#!/usr/bin/env node

/**
 * Script para gerar imagens hero do JusCash usando Gemini
 *
 * Uso: npm run generate:hero-images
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

// Conceitos para gerar - FOTORREALISTA
const concepts = [
  {
    name: "fluxo-financeiro-legal",
    prompt:
      "Photorealistic 3D render: A modern professional workspace with a sleek glass desk. On the desk: a high-end monitor displaying financial dashboards with ascending charts and KPI metrics in bright greens and blues. Scattered Brazilian real notes and gold coins on the desk, some in motion blur. In the background: a confident lawyer in tailored business suit reviewing legal documents. Soft studio lighting, shallow depth of field. Premium office environment. 4K, photographic quality, cinematic lighting, professional photography.",
  },
  {
    name: "crescimento-confianca",
    prompt:
      "Photorealistic photograph: A professional lawyer in elegant business attire (navy suit, white shirt) holding a modern tablet displaying vibrant financial charts and growing metrics in blues and greens. Standing confidently in a modern law office. Behind them: a glass wall showing blurred view of a prestigious office building. Brazilian currency (real notes and coins) subtly visible on desk. Warm professional lighting, shallow depth of field. Premium corporate photography, 4K, cinematic quality, high-end professional portrait lighting.",
  },
];

async function generateImage(concept) {
  try {
    console.log(`\n📸 Gerando: ${concept.name}...`);

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-flash-image-preview",
    });

    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: concept.prompt,
            },
          ],
        },
      ],
    });

    const result = response.response;

    if (!result.candidates || result.candidates.length === 0) {
      console.error(`❌ Erro ao gerar ${concept.name}: sem resposta`);
      return null;
    }

    const candidate = result.candidates[0];
    if (!candidate.content.parts || candidate.content.parts.length === 0) {
      console.error(`❌ Erro ao gerar ${concept.name}: sem conteúdo`);
      return null;
    }

    const part = candidate.content.parts[0];

    // Salvar imagem (a API retorna base64 ou URL)
    const outputDir = path.join(__dirname, "../public/hero-images");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputFile = path.join(outputDir, `${concept.name}.png`);

    // Se for base64, salvar como arquivo
    if (part.inlineData) {
      const buffer = Buffer.from(part.inlineData.data, "base64");
      fs.writeFileSync(outputFile, buffer);
      console.log(`✅ Salvo: ${outputFile}`);
      return outputFile;
    } else if (part.text) {
      // Se for URL, apenas log
      console.log(`✅ URL da imagem: ${part.text}`);
      return part.text;
    }

    return null;
  } catch (error) {
    console.error(`❌ Erro ao gerar ${concept.name}:`, error.message);
    return null;
  }
}

async function main() {
  console.log("🎨 JusCash Hero Images Generator");
  console.log("================================\n");

  for (const concept of concepts) {
    await generateImage(concept);
  }

  console.log("\n✅ Geração concluída!");
  console.log("📁 Imagens salvas em: public/hero-images/");
}

main();
