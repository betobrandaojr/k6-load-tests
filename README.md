# Stress Test with k6 – README

Este repositório contém o script de teste de carga utilizando **k6**.

## 🚀 Como executar o teste com k6

### 1. Instalar o k6

[Link instalação K6](https://grafana.com/docs/k6/latest/set-up/install-k6/)

### 2. Executar o teste

Certifique-se de que sua API Go está rodando e ajuste o endereço que deseja fazer a requisição.

Depois execute:

```bash
k6 run ladder_test.js
```

### 4. Resultado

O k6 exibirá métricas como:

- latência
- throughput
- erros
- duração das requisições
- VUs ativos

Use isso para analisar o comportamento da sua API.

---
