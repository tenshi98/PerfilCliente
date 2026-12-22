import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OpenAIService {

  private readonly urlApi = environment.url_api;
  constructor(private http: HttpClient) { }


  sendChat(text: string) {
    let obj = {
      Text: text
    };
    let urlRegistro = this.urlApi + 'chat';

    const headers = { 'Content-Type': 'application/json' };
    return this.http.post(urlRegistro, JSON.stringify(obj), { headers });
  }

  chatGTPJson(body: string, question:string) {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.openai_api_key}`
    };

    const requestBody = {
      "model": "gpt-4o",
      "messages": [
        {
          "role": "assistant",
          "content": [
            {
              "type": "text",
              "text": "You are a helpful assistant. You answer questions about food. Here is what you know about it:\n\n" + body  + "\n\nIn your response, always returns just the name in a comma separated list each name. And you will work with this information during the conversation."
            }
          ]
        },
        {
          "role": "user",
          "content": [
            {
              "type": "text",
              "text": question
            }
          ]
        }
      ],
      "temperature": 1,
      "max_tokens": 4095,
      "top_p": 1
    };

    return this.http.post<any>('https://api.openai.com/v1/chat/completions', requestBody, { headers });
  }

  sendMessage(messages:any) {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.openai_api_key}`
    };
    const requestBody = {
      "model": "gpt-4o-mini",
      "messages": messages,
      "temperature": 1,
      "max_tokens": 4095,
      "top_p": 1
    };

    return this.http.post<any>('https://api.openai.com/v1/chat/completions', requestBody, { headers });
  }

  lookForImages(img: string) {
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.openai_api_key}`
    };

    const requestBody = {
      "model": "gpt-4o",
      "messages": [
        {
          "role": "system",
          "content": "Dime que producto es el que está en la imagen. Quiero solo el producto principal, lo que es. No quiero marcas, no quiero sugerencias, solo el tipo de producto que es, que sea singular. En la siguiente estructura: {'Product': 'resultado'}"

        },
        {
          "role": "user",
          "content": [
            {
              "type": "image_url",
              "image_url": {
                "url": img
              }
            }
          ]
        }
      ],
      "temperature": 0.5,
      "max_tokens": 64,
      "top_p": 1
    };

    return this.http.post<any>('https://api.openai.com/v1/chat/completions', requestBody, { headers });
  }
}
