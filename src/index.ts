import {OpenAI} from 'openai';
import dotenv from 'dotenv'

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env['OPENAI_API_KEY'],
});

async function run() {
  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      { 
        role: 'user', 
        content: 'Say this is a test' 
      }
    ],
  });

  console.log("response : ", response.choices[0]?.message.content);
}

run();
