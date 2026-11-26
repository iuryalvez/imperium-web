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

  it("gráfico do peso em ordem cronológica, com peso e peso ideal", () => {
    const { grafico } = montarExportacaoAnimal(historico);

    expect(grafico.pontos).toEqual([
      { rotulo: "01/10/2026", peso: 31, pesoIdeal: 24 },
      { rotulo: "01/11/2026", peso: 30, pesoIdeal: 24 },
    ]);
    expect(grafico.series.map((s) => s.chave)).toEqual(["peso", "pesoIdeal"]);
  });

  it("com uma avaliação só não há gráfico", () => {
    const conteudo = montarExportacaoAnimal(historicoUmaAvaliacao);

    expect(conteudo.seriePeso).toHaveLength(1);
    expect(conteudo.grafico).toBeNull();
  });

  it("animal sem consultas gera tabelas vazias sem quebrar", () => {
    const conteudo = montarExportacaoAnimal({ nome: "Sem Nada", especie: "Gato", tutores: [], consultas: [] });

    expect(conteudo.avaliacoes.linhas).toEqual([]);
    expect(conteudo.tutores.linhas).toEqual([]);
    expect(conteudo.grafico).toBeNull();
  });
});
