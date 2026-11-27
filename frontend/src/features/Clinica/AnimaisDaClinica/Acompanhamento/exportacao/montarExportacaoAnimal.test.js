import { montarExportacaoAnimal } from "./montarExportacaoAnimal";
import { historico, historicoDoTecnico, historicoUmaAvaliacao } from "./__fixtures__/historicoExportacao";

const campo = (conteudo, rotulo) => conteudo.cadastro.find((c) => c.rotulo === rotulo);
const chaves = (tabela) => tabela.colunas.map((c) => c.chave);

describe("montarExportacaoAnimal", () => {
  it("monta o cadastro com os rótulos e os tipos para o PDF e o Excel", () => {
    const conteudo = montarExportacaoAnimal(historico);

    expect(conteudo.titulo).toBe("Ficha do animal: Rex Júnior");
    expect(campo(conteudo, "Espécie").valor).toBe("Cão");
    expect(campo(conteudo, "Raça").valor).toBe("Labrador");
    expect(campo(conteudo, "Castrado").valor).toBe("Sim");
    expect(campo(conteudo, "Peso atual")).toEqual(
      expect.objectContaining({ valor: 29.1, tipo: "numero", casas: 2, sufixo: "kg" })
    );
    expect(campo(conteudo, "Nascimento")).toEqual(expect.objectContaining({ valor: "2020-03-10T00:00:00", tipo: "data" }));
    expect(campo(conteudo, "ECC atual").valor).toBe("7 - Sobrepeso");
  });

  it("com contato do tutor, a tabela tem telefone formatado e e-mail", () => {
    const { tutores } = montarExportacaoAnimal(historico);

    expect(chaves(tutores)).toEqual(["nome", "telefone", "email"]);
    expect(tutores.linhas).toEqual([{ nome: "Maria Fictícia", telefone: "(62) 99999-8888", email: "maria@exemplo.test" }]);
  });

  it("para o TECNICO (tutor só com nome) não há colunas de contato", () => {
    const { tutores } = montarExportacaoAnimal(historicoDoTecnico);

    expect(chaves(tutores)).toEqual(["nome"]);
    expect(tutores.linhas).toEqual([{ nome: "Maria Fictícia", telefone: null, email: null }]);
  });

  it("avaliações só das consultas avaliadas e não canceladas, mais recente primeiro", () => {
    const { avaliacoes } = montarExportacaoAnimal(historico);

    expect(avaliacoes.linhas.map((a) => a.data)).toEqual(["2026-11-01T10:00:00", "2026-10-01T10:00:00"]);
    expect(avaliacoes.linhas[0]).toEqual({
      data: "2026-11-01T10:00:00",
      peso: 30,
      pesoIdeal: 24,
      ecc: "7 - Sobrepeso",
      grauAtividade: "Moderado",
      reprodutivo: null,
      profissional: "Dra. Ana",
    });
  });

  it("a coluna de situação reprodutiva só entra quando alguma avaliação tem", () => {
    expect(chaves(montarExportacaoAnimal(historico).avaliacoes)).not.toContain("reprodutivo");

    const gestante = {
      ...historico,
      sexo: "Femea",
      consultas: [{ ...historico.consultas[0], avaliacao: { ...historico.consultas[0].avaliacao, isGestante: true, semanaGestacao: 5 } }],
    };
    const { avaliacoes } = montarExportacaoAnimal(gestante);
    expect(chaves(avaliacoes)).toContain("reprodutivo");
    expect(avaliacoes.linhas[0].reprodutivo).toBe("Gestante (semana 5)");
  });

  it("gráficos do peso e do ECC em ordem cronológica, com eixo por data", () => {
    const { graficos } = montarExportacaoAnimal(historico);
    const [peso, ecc] = graficos;

    expect(graficos.map((g) => g.aba)).toEqual(["Gráfico peso", "Gráfico ECC"]);
    expect(peso.eixoX).toBe("data");
    expect(peso.pontos.map((p) => [p.data, p.peso, p.pesoIdeal])).toEqual([
      ["2026-10-01T10:00:00", 31, 24],
      ["2026-11-01T10:00:00", 30, 24],
    ]);
    expect(peso.pontos[0].x).toBeLessThan(peso.pontos[1].x);
    expect(peso.series.map((s) => s.chave)).toEqual(["peso", "pesoIdeal"]);
    expect(peso.tabela.colunas.map((c) => c.chave)).toEqual(["data", "peso", "pesoIdeal"]);
  });

  it("o gráfico do ECC tem eixo de 1 a 9, a faixa ideal do cão e o rótulo da classe", () => {
    const ecc = montarExportacaoAnimal(historico).graficos[1];

    expect(ecc.dominioY).toEqual([1, 9]);
    expect(ecc.faixa).toEqual(expect.objectContaining({ y1: 3.5, y2: 5.5, rotulo: "Faixa ideal (4 e 5, WSAVA)" }));
    expect(ecc.pontos.map((p) => p.rotulo)).toEqual(["8 - Obesidade", "7 - Sobrepeso"]);
    expect(ecc.tabela.colunas.map((c) => c.chave)).toEqual(["data", "ecc", "rotulo"]);
  });

  it("no gato a faixa ideal é só o 5", () => {
    const ecc = montarExportacaoAnimal({ ...historico, especie: "Gato" }).graficos[1];

    expect(ecc.faixa).toEqual(expect.objectContaining({ y1: 4.5, y2: 5.5, rotulo: "Faixa ideal (5, WSAVA)" }));
  });

  it("cão com avaliação sem ECC: o peso entra e o ECC fica de fora com menos de dois pontos", () => {
    const semEcc = {
      ...historico,
      consultas: historico.consultas.map((c) =>
        c.id === 1 ? { ...c, avaliacao: { ...c.avaliacao, condicaoCorporal: null } } : c
      ),
    };

    expect(montarExportacaoAnimal(semEcc).graficos.map((g) => g.tipo)).toEqual(["peso"]);
  });

  it("com uma avaliação só não há gráfico", () => {
    expect(montarExportacaoAnimal(historicoUmaAvaliacao).graficos).toEqual([]);
  });

  it("animal sem consultas gera tabelas vazias sem quebrar", () => {
    const conteudo = montarExportacaoAnimal({ nome: "Sem Nada", especie: "Gato", tutores: [], consultas: [] });

    expect(conteudo.avaliacoes.linhas).toEqual([]);
    expect(conteudo.tutores.linhas).toEqual([]);
    expect(conteudo.graficos).toEqual([]);
  });
});
