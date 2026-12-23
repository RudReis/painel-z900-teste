# Navegação no painel Z900

Página que mostra a próxima curva no painel TFT de uma Kawasaki por Web Bluetooth.
Chrome no Android ou no PC; no iPhone, o navegador Bluefy. A tela precisa ficar ligada.

- Conexão, seta e distância validadas em uma `Kawasaki-ZR900S` com iPhone e Bluefy.
- A navegação por GPS só foi testada em simulação. Configure tudo com a moto parada.
- Só Brasil. Não há trânsito nem bloqueios.
- Radares e limites vêm do OpenStreetMap: podem faltar ou estar errados. Vale a placa.

O resumo de viagem (velocidade máxima, média, distância e nome do destino) vem do GPS e fica só no navegador.
Lugares salvos e buscas recentes também. O caminho percorrido só é guardado se você ligar "Guardar trajeto".

A voz usa a fala do próprio navegador; nem todo navegador de iPhone permite.

Sua posição e o destino são enviados aos serviços públicos do OpenStreetMap: Nominatim (busca), OSRM (rota) e Valhalla (limites de velocidade ao longo da rota).
O mapa usa MapLibre GL e OpenFreeMap, que recebe a área exibida.
Dados © [colaboradores do OpenStreetMap](https://www.openstreetmap.org/copyright), licença ODbL, inclusive `brasil.json` (fronteira e radares), que `node update-brasil.js` refaz.

O protocolo foi portado para JavaScript a partir do [wazeology](https://github.com/agstrc/wazeology) (Apache-2.0).
Sem vínculo com a Kawasaki, o Waze ou o Google.

Fonte [Saira](https://github.com/Omnibus-Type/Saira), licença OFL (`fonts/LICENSE.txt`).
