import fs from "fs";
import OpenAI from "openai";
import dotenv from 'dotenv'

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env['OPENAI_API_KEY'],
});

async function main() {
  const stream = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: "Say this is a test" }],
    stream: true,
  });

  let output = "";

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || "";
    process.stdout.write(content); 
    output += content; 
  }

  const jsonData = JSON.stringify({ response: output }, null, 2);
  fs.writeFileSync("apiData.json", jsonData);
  console.log("\n✅ Data saved to apiData.json");

  fs.writeFile("myFile.txt", output, (err) => {
    if (err) throw err;
    console.log("✅ myFile.txt saved!");
  });
}

main();