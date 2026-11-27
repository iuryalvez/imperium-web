import { render, screen, fireEvent } from "@testing-library/react";
import CartaoEvolucao from "./CartaoEvolucao";

// O Recharts não desenha no jsdom (sem tamanho): o gráfico vira um marcador com as props
jest.mock("./GraficoEvolucao", () => (props) => (
  <div data-testid={`grafico-${props.tipo}`}>
    {props.pontos.length} pontos{props.faixaIdeal ? ` faixa ${props.faixaIdeal.y1}-${props.faixaIdeal.y2}` : ""}
  </div>
));

// jsdom não tem matchMedia (usado pelo antd). Função comum: o CRA reseta os mocks (resetMocks).
const semEfeito = () => {};
window.matchMedia = (query) => ({
  matches: false,
  media: query,
  addListener: semEfeito,
  removeListener: semEfeito,
  addEventListener: semEfeito,
  removeEventListener: semEfeito,
});

const consulta = (id, dataConsulta, peso, condicaoCorporal) => ({
  id,
  dataConsulta,
  status: "Concluída",
  avaliacao: { id, peso, pesoIdeal: null, condicaoCorporal },
});

describe("CartaoEvolucao", () => {
  it("abre no ECC e mostra o gráfico com duas ou mais avaliações, com a faixa da espécie", () => {
    const historico = {
      especie: "Gato",
      consultas: [consulta(2, "2026-06-01T10:00:00", 5.2, 6), consulta(1, "2026-03-01T10:00:00", 5, 5)],
    };

    render(<CartaoEvolucao historico={historico} />);

    expect(screen.getByText("Evolução")).toBeInTheDocument();
    expect(screen.getByTestId("grafico-ecc")).toHaveTextContent("2 pontos faixa 4.5-5.5");
  });

  it("troca para o peso pela aba", () => {
    const historico = {
      especie: "Cao",
      consultas: [consulta(2, "2026-06-01T10:00:00", 28, null), consulta(1, "2026-03-01T10:00:00", 30, 7)],
    };

    render(<CartaoEvolucao historico={historico} />);
    // Cão com uma avaliação sem ECC: um ponto só no ECC, dois no peso
    expect(screen.getByText(/duas avaliações com ECC/)).toBeInTheDocument();

    fireEvent.click(screen.getByText("Peso"));

    expect(screen.getByTestId("grafico-peso")).toHaveTextContent("2 pontos");
  });

  it("com uma avaliação só mostra o aviso no lugar do gráfico", () => {
    const historico = { especie: "Cao", consultas: [consulta(1, "2026-03-01T10:00:00", 30, 7)] };

    render(<CartaoEvolucao historico={historico} />);

    expect(screen.queryByTestId("grafico-ecc")).not.toBeInTheDocument();
    expect(screen.getByText(/duas avaliações com ECC/)).toBeInTheDocument();
  });
});
