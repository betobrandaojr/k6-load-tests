import http from 'k6/http';
import { sleep } from 'k6';

export let options = {
    stages: [
        // RAMP-UP
        { duration: '30s', target: 20 },  // 0 → 20 VUs
        { duration: '30s', target: 40 },  // 20 → 40 VUs
        { duration: '30s', target: 60 },  // 40 → 60 VUs
        { duration: '30s', target: 80 },  // 60 → 80 VUs
        { duration: '30s', target: 100 }, // 80 → 100 VUs

        // STEADY STATE
        { duration: '60s', target: 100 }, // mantém 100 VUs por 1 min

        // RAMP-DOWN 
        { duration: '30s', target: 80 },  // 100 → 80
        { duration: '30s', target: 60 },  // 80 → 60
        { duration: '30s', target: 40 },  // 60 → 40
        { duration: '30s', target: 20 },  // 40 → 20
        { duration: '30s', target: 0 },   // 20 → 0
    ],
};

export default function () {
    http.get("http://localhost:8080");// Ajuste a URL conforme necessário
    sleep(1);
}
