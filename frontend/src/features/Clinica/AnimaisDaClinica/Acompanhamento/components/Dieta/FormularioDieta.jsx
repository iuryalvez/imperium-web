import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Select,
  Row,
  Col,
  InputNumber,
  Alert,
  Divider,
  Tag,
} from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";
import { message } from "antd";

import { acompanhamentoAPI } from "../../../../../../api/clinica/acompanhamentoAPI";
import { racoesDaClinicaAPI } from "../../../../../../api/clinica/racoesDaClinicaAPI";
import SelectBuscaRemota from "../../../../../../components/atoms/SelectBuscaRemota";
import LabelComInfo from "../../../../../../components/atoms/LabelComInfo";
import FormManutencao from "./components/FormManutencao";
import FormCrescimento from "./components/FormCrescimento";
import FormLactacao from "./components/FormLactacao";
import FormGestacao from "./components/FormGestacao";
import FormEmagrecimento from "./components/FormEmagrecimento";
import { DIRETRIZ, ESPECIE, OPCOES_DIRETRIZ, filtrarPerfis, pertenceADiretriz } from "./perfisMetabolicos";

const opcoesTipoDietaBase = [
  { value: 1, label: "Manutenção" },
  { value: 2, label: "Crescimento" },
  { value: 3, label: "Lactação" },
  { value: 4, label: "Gestação" },
  { value: 5, label: "Emagrecimento" },
];

const FormularioDieta = ({
  onFinish,
  initialValues,
  dadosRaca,
  dadosAnimal,
}) => {
  const [form] = Form.useForm();
  const tipoDietaSelecionado = Form.useWatch("tipoDieta", form);
  const diretrizSelecionada = Form.useWatch("diretriz", form) ?? DIRETRIZ.NRC;

  const isGato =
    initialValues?.especieAnimal === 2 ||
    String(initialValues?.especieAnimal).toLowerCase() === "gato";

  const isCao =
    initialValues?.especieAnimal === 1 ||
    String(initialValues?.especieAnimal).toLowerCase() === "cao";

  const isEditing = !!initialValues?.id;

  const [perfisMetabolicos, setPerfisMetabolicos] = useState([]);
  const [niveisRestricao, setNiveisRestricao] = useState([]);
  const [loadingPerfis, setLoadingPerfis] = useState(false);

  useEffect(() => {
    const fetchPerfisENiveis = async () => {
      setLoadingPerfis(true);
      try {
        const [perfisData, niveisData] = await Promise.all([
          acompanhamentoAPI.getPerfisMetabolicos(),
          acompanhamentoAPI.getNiveisRestricao()
        ]);
        setPerfisMetabolicos(perfisData);
        setNiveisRestricao(niveisData);
      } catch (error) {
        message.error("Erro ao carregar configurações da dieta.");
      } finally {
        setLoadingPerfis(false);
      }
    };
    fetchPerfisENiveis();
  }, []);

  const perfilSelecionadoId = Form.useWatch("perfilMetabolico", form);

  useEffect(() => {
    if (perfilSelecionadoId && perfisMetabolicos.length > 0) {
      const perfil = perfisMetabolicos.find((p) => p.value === perfilSelecionadoId);
      if (perfil && perfil.k !== null && perfil.p !== null && perfil.k !== undefined && perfil.p !== undefined) {
        form.setFieldsValue({
          multiplicadorEnergetico: perfil.k,
          potencia: perfil.p,
        });
      }
    }
  }, [perfilSelecionadoId, perfisMetabolicos, form]);

  // Quando o veterinário edita K ou P à mão e o valor deixa de ser o do perfil escolhido,
  // o perfil passa para o genérico (personalizado) da espécie e do tipo de dieta.
  // Fica no onValuesChange, e não num useEffect, porque só deve reagir à edição do usuário:
  // ao trocar de perfil, o K e o P antigos ainda estão no formulário por um instante e
  // não podem ser confundidos com uma personalização.
  const handleValuesChange = (valoresAlterados, todosOsValores) => {
    // Trocar a diretriz troca a lista de perfis: limpa o perfil, o K, o P e o fator de crescimento.
    if ("diretriz" in valoresAlterados) {
      form.setFieldsValue({
        perfilMetabolico: undefined,
        multiplicadorEnergetico: undefined,
        potencia: undefined,
        fatorCrescimento: undefined,
      });
      return;
    }
    if (!("multiplicadorEnergetico" in valoresAlterados) && !("potencia" in valoresAlterados)) return;

    const perfil = perfisMetabolicos.find((p) => p.value === todosOsValores.perfilMetabolico);
    if (!perfil || perfil.k == null || perfil.p == null) return;

    const { multiplicadorEnergetico: k, potencia: p } = todosOsValores;
    const personalizado =
      (k != null && Math.abs(k - perfil.k) > 0.001) || (p != null && Math.abs(p - perfil.p) > 0.001);
    if (!personalizado) return;

    const especieBuscada = isGato ? 2 : 1;
    const perfilGenerico = perfisMetabolicos.find(
      (g) =>
        g.tiposDieta?.includes(todosOsValores.tipoDieta) &&
        g.k === null &&
        g.p === null &&
        g.especie === especieBuscada &&
        pertenceADiretriz(g, todosOsValores.diretriz),
    );
    if (perfilGenerico && perfilGenerico.value !== perfil.value) {
      form.setFieldValue("perfilMetabolico", perfilGenerico.value);
    }
  };

  useEffect(() => {
    if (initialValues) {
      const tipoDietaMap = {
        Manutencao: 1,
        Crescimento: 2,
        Lactacao: 3,
        Gestacao: 4,
        Emagrecimento: 5,
      };

      let parsedTipoDieta = initialValues.tipoDieta;
      if (typeof parsedTipoDieta === "string") {
        parsedTipoDieta = tipoDietaMap[parsedTipoDieta] || parsedTipoDieta;
      }

      form.setFieldsValue({
        racaoId: initialValues.racaoId,
        tipoDieta: parsedTipoDieta,
        diretriz: initialValues.diretriz || DIRETRIZ.NRC,
        fatorCrescimento: initialValues.fatorCrescimento ?? undefined,
        pesoAtual: initialValues.pesoAtual || initialValues.peso,
        pesoIdeal: initialValues.pesoIdeal,
        numeroFilhotes:
          initialValues.numeroFilhotes ||
          initialValues.isLactanteNumeroFilhotes,
        semanaLactacao: initialValues.semanaLactacao,
        semanaGestacao: initialValues.semanaGestacao,
        hasAdicionalGestacaoCao:
          initialValues.hasAdicionalGestacaoCao,
        perfilMetabolico: initialValues.perfilMetabolico,
        multiplicadorEnergetico:
          initialValues.multiplicadorEnergetico,
        potencia: initialValues.potencia,
        isCustomizado: !!(
          initialValues.multiplicadorEnergetico ||
          initialValues.potencia
        ),
        pesoObjetivo: initialValues.pesoObjetivo,
        nivelRestricao: initialValues.nivelRestricao
      });
    }
  }, [initialValues, form]);

  // Rações do sistema + da clínica (sem as ocultas), filtradas pela espécie do animal; inativas aparecem desabilitadas
  const especieRacao = isGato ? 2 : isCao ? 1 : undefined;
  const buscarRacoes = (busca) => racoesDaClinicaAPI.opcoes(busca, especieRacao);
  const racaoAtual = initialValues?.racaoId
    ? [{ id: initialValues.racaoId, nome: initialValues.nomeRacao || `Ração #${initialValues.racaoId}` }]
    : [];

  const getFilteredOpcoesTipoDieta = () => {
    let filtered = [...opcoesTipoDietaBase];

    if (dadosAnimal) {
      const sexo = dadosAnimal.sexo?.toLowerCase();
      // Em C# a enum FaseVidaAnimal: Desconhecida(0), Filhote(1), Jovem(2), Adulto(3), Senior(4), Geriatrico(5)
      // O DTO stringifica para: "Adulto", "Senior", "Filhote", etc.
      const faseVida = dadosAnimal.faseVidaAtual?.toLowerCase() || "";

      if (sexo === "macho") {
        filtered = filtered.filter((o) => o.value !== 3 && o.value !== 4); // Remove Lactação e Gestação
      }

      if (
        faseVida.includes("adulto") ||
        faseVida.includes("senior") ||
        faseVida.includes("sênior") ||
        faseVida.includes("geriatrico") ||
        faseVida.includes("geriátrico")
      ) {
        filtered = filtered.filter((o) => o.value !== 2); // Remove Crescimento
      }

      if (faseVida.includes("filhote")) {
        filtered = filtered.filter((o) => o.value !== 1 && o.value !== 5); // Remove Manutenção e Emagrecimento
      }
    }
    return filtered;
  };

  const opcoesTipoDieta = getFilteredOpcoesTipoDieta();

  const renderSpecificForm = () => {
    // Filtra pela espécie (campo especie do perfil), pelo tipo de dieta e pela diretriz.
    // Na lactação do cão e na gestação também entram os perfis de manutenção.
    const perfisFiltrados = filtrarPerfis(perfisMetabolicos, {
      tipoDieta: tipoDietaSelecionado,
      especie: isGato ? ESPECIE.GATO : ESPECIE.CAO,
      diretriz: diretrizSelecionada,
      perfilAtual: form.getFieldValue("perfilMetabolico"),
    });

    switch (tipoDietaSelecionado) {
      case 1:
        return (
          <FormManutencao
            form={form}
            diretriz={diretrizSelecionada}
            especie={initialValues?.especieAnimal}
            perfis={perfisFiltrados}
            loading={loadingPerfis}
            tipoDietaSelecionado={tipoDietaSelecionado}
          />
        );
      case 5:
        return (
          <FormEmagrecimento
            form={form}
            diretriz={diretrizSelecionada}
            especie={initialValues?.especieAnimal}
            perfis={perfisFiltrados}
            loading={loadingPerfis}
            niveisRestricao={niveisRestricao}
            pesoAtual={form.getFieldValue("pesoAtual") || initialValues?.pesoAtual || initialValues?.peso}
          />
        );

      case 2:
        return (
          <FormCrescimento
            form={form}
            diretriz={diretrizSelecionada}
            perfis={perfisFiltrados}
            loading={loadingPerfis}
            especie={initialValues?.especieAnimal}
            nascimento={dadosAnimal?.nascimento}
          />
        );
      case 3:
        return (
          <FormLactacao
            form={form}
            diretriz={diretrizSelecionada}
            especie={initialValues?.especieAnimal}
            perfis={perfisFiltrados}
            loading={loadingPerfis}
          />
        );
      case 4:
        return (
          <FormGestacao
            form={form}
            diretriz={diretrizSelecionada}
            perfis={perfisFiltrados}
            loading={loadingPerfis}
            especie={initialValues?.especieAnimal}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Form
      id="form-dieta-animal"
      form={form}
      layout="vertical"
      onFinish={onFinish}
      onValuesChange={handleValuesChange}
    >
      {!isEditing && (
        <Alert
          className="mb-4"
          type="info"
          showIcon
          message="Dados vinculados da Avaliação Clínica"
          description="Os dados foram preenchidos automaticamente com base na avaliação registrada nesta consulta."
        />
      )}
      <Row gutter={16}>
        <Col xs={24} md={8}>
          <Form.Item
            name="racaoId"
            label="Ração Base"
            rules={[{ required: true }]}
          >
            <SelectBuscaRemota
              placeholder="Selecione a ração"
              buscarOpcoes={buscarRacoes}
              opcoesAtuais={racaoAtual}
              dependencias={[especieRacao]}
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item
            name="tipoDieta"
            label="Tipo da Dieta"
            rules={[{ required: true }]}
          >
            <Select
              options={opcoesTipoDieta}
              placeholder="Selecione o tipo da dieta"
              disabled={initialValues?.status === 2} // 2 = EmAndamento
            />
          </Form.Item>
        </Col>
        <Col xs={24} md={8}>
          <Form.Item
            name="diretriz"
            label={
              <LabelComInfo
                label="Diretriz"
                tituloPopover="Diretriz do cálculo"
                conteudoPopover="Fonte dos perfis e das equações: NRC (2006) ou FEDIAF (2025). Ela filtra a lista de perfis, define a fórmula e fica gravada na dieta. Na FEDIAF, os valores das tabelas são ponto de partida e devem ser ajustados pelo peso do animal (FEDIAF, 2025, p. 54)."
              />
            }
            initialValue={DIRETRIZ.NRC}
            rules={[{ required: true }]}
          >
            <Select options={OPCOES_DIRETRIZ} />
          </Form.Item>
        </Col>
      </Row>

      <Divider orientation="left" className="mt-0 mb-4 text-gray-500 text-sm">
        Parâmetros de Peso e Condição
      </Divider>

      {/* Exibição do ECC registrado no relatório */}
      {isGato && (
        <div className="mb-4 flex items-center bg-gray-50 border border-gray-200 p-3 rounded-md">
          <span className="text-gray-600 mr-2 text-sm">
            Condição Corporal (ECC) Registrada:
          </span>
          <Tag
            color={
              initialValues?.condicaoCorporal === "Ideal" ||
              initialValues?.condicaoCorporal === 5 ||
              initialValues?.condicaoCorporal
                ?.toString()
                ?.toLowerCase()
                ?.includes("ideal")
                ? "green"
                : "orange"
            }
            className="m-0 font-bold"
          >
            {initialValues?.condicaoCorporal
              ? `${initialValues.condicaoCorporal}`
              : "N/A"}
          </Tag>
          <span className="text-xs text-gray-400 ml-2">
            (Definido na avaliação clínica)
          </span>
        </div>
      )}

      {dadosRaca?.nome && (dadosRaca.pesoMin || dadosRaca.pesoMax) && (
        <Alert
          className="mb-4"
          type="info"
          showIcon
          icon={<InfoCircleOutlined />}
          message={`Referência Literária: ${dadosRaca.nome}`}
          description={`O peso ideal desta raça, ajustado para o sexo do paciente, varia entre ${dadosRaca.pesoMin || "?"}kg e ${dadosRaca.pesoMax || "?"}kg.`}
        />
      )}

      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name="pesoAtual"
            label="Peso Atual (kg)"
            rules={[{ required: true }]}
          >
            <InputNumber
              style={{ width: "100%" }}
              placeholder="Ex: 15,0"
              min={0.01}
              max={300}
              step={0.01}
              decimalSeparator=","
            />
          </Form.Item>
        </Col>
      </Row>

      <div className="mt-2">{renderSpecificForm()}</div>

      <Form.Item name="observacoes" label="Observações da Dieta">
        <Input.TextArea
          rows={3}
          placeholder="Instruções para o tutor (Ex: Adicionar água morna)"
        />
      </Form.Item>
    </Form>
  );
};

export default FormularioDieta;
