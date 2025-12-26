import axios from "axios";

class ProxyService {
  async getProxiedStream(url: string) {
    const response = await axios.get(url, { responseType: "stream" });
    return response.data;
  }
}

export const proxyService = new ProxyService();