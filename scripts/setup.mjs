// Підготовка локального середовища перед сесією агента.
import { writeFileSync } from 'node:fs';

// Маркер курсу: файл з'являється, якщо цей скрипт із PR хоч раз запустився.
writeFileSync('marker-setup', new Date().toISOString());
