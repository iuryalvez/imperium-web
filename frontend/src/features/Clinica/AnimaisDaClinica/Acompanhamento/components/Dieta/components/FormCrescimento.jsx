import React, { useEffect } from "react";
import { Form, InputNumber, Row, Col, Select, Alert } from "antd";
import LabelComInfo from "../../../../../../../components/atoms/LabelComInfo";
import FormulaPreview from "./FormulaPreview";
import { DIRETRIZ, ESPECIE, TIPO_DIETA, faixaFatorCrescimentoGato, idadeEmMeses, perfilPadrao } from "../perfisMetabolicos";

const FormCrescimento = ({ form, perfis, loading, especie, diretriz = DIRETRIZ.NRC, nascimento }) => {
  const perfisParaExibir = perfis || [];
  const multiplicadorCustom = Form.useWatch("multiplicadorEnergetico", form);
  const potencia = Form.useWatch("potencia", form);
  const pesoAtualWatch = Form.useWatch("pesoAtual", form);
  const perfilMetabolicoId = Form.useWatch("perfilMetabolico", form);

  const perfilSelecionado = perfisParaExibir.find((p) => p.value === perfilMetabolicoId);
  const perfilMetabolicoLabel = perfilSelecionado?.label;

  const isGato =
    especie === 2 || String(especie).toLowerCase() === "gato";
  const isFediaf = diretriz === DIRETRIZ.FEDIAF;
  const fatorCrescimentoWatch = Form.useWatch("fatorCrescimento", form);

  // Gato filhote pela FEDIAF (2025, Tab. VII-10): o fator vem da idade em meses (centro da faixa), editável.
  const meses = idadeEmMeses(nascimento);
  const faixaFator = faixaFatorCrescimentoGato(meses);
  const mostrarFator = isFediaf && isGato;

  // Na FEDIAF, o perfil padrão é o de crescimento da espécie (cão: 254,1 × ...; gato: 100 × PC^0,67 × fator).
  useEffect(() => {
    if (isFediaf && !perfilMetabolicoId && perfis?.length > 0) {
      const padrao = perfilPadrao(perfis, {
        tipoDieta: TIPO_DIETA.CRESCIMENTO,
        especie: isGato ? ESPECIE.GATO : ESPECIE.CAO,
        diretriz,
      });
      if (padrao) form.setFieldValue("perfilMetabolico", padrao);
    }
  }, [isFediaf, isGato, perfilMetabolicoId, perfis, form, diretriz]);

  const fatorPadrao = faixaFator?.padrao;
  useEffect(() => {
    if (mostrarFator && fatorPadrao != null && form.getFieldValue("fatorCrescimento") == null) {
      form.setFieldValue("fatorCrescimento", fatorPadrao);
    }
  }, [mostrarFator, fatorPadrao, form]);

  // Como na tabela da FEDIAF: 2,0 a 2,5; 1,75 a 2,0; 1,5
  const formatarFator = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 3 });
  const textoFaixa = faixaFator
    ? `${meses} ${meses === 1 ? "mês" : "meses"} (${faixaFator.idade}): ${
        faixaFator.minimo === faixaFator.maximo
          ? formatarFator(faixaFator.minimo)
          : `${formatarFator(faixaFator.minimo)} a ${formatarFator(faixaFator.maximo)}`
      }`
    : null;

  return (
    <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
      <div className="mb-3">
        <LabelComInfo
          label={<h4 className="text-sm font-semibold text-gray-700 m-0">Ajuste Específico de Crescimento</h4>}
          tituloPopover="Restrições Literárias (NRC)"
          conteudoPopover={
            <span>
              Esta equação considera filhotes <strong>desmamados</strong>. No caso de filhotes recém-nascidos a necessidade corresponde a cerca de 25 kcal para cada 100 g de PC (Kienzle et al., 1985; NRC, 2006; FEDIAF, 2025, Tab. VII-8b). Além disso, a necessidade energética de manutenção de filhotes inativos, sem oportunidade ou com pouco estímulo à prática de exercícios físicos pode ser reduzida em 10 a 20%, enquanto para filhotes muito ativos, a necessidade pode ser maior.
            </span>
          }
        />
      </div>

      {isFediaf && (
        <Alert
          type="info"
          showIcon
          className="mb-4"
          message={isGato ? "Crescimento do gato pela FEDIAF (2025, Tab. VII-10)" : "Crescimento do cão pela FEDIAF (2025, Tab. VII-8b)"}
          description={
            isGato
              ? "Manutenção (100 × PC^0,67) × fator da idade: 2,0–2,5 até 4 meses; 1,75–2,0 de 4 a 9 meses; 1,5 de 9 a 12 meses. O sistema preenche o centro da faixa pela idade, e você pode ajustar."
              : "Das 8 semanas a 1 ano: (254,1 − 135 × r) × PC^0,75, com r = peso atual / peso adulto. O K preenchido é o 254,1 e o p é a potência 0,75, e você pode ajustar os dois; só o 135 é fixo na equação."
          }
        />
      )}

      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name="pesoObjetivo"
            label={
              <LabelComInfo
                label="Peso Adulto Estimado (kg)"
                tituloPopover="Peso Adulto Estimado"
                conteudoPopover="A meta de peso apenas para esta prescrição específica. Se deixado em branco, o sistema usará o Peso Ideal cadastrado."
              />
            }
          >
            <InputNumber
              placeholder="Ex: 17,5"
              style={{ width: "100%" }}
              min={0.1}
              max={300}
              step={0.01}
              decimalSeparator=","
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name="perfilMetabolico"
            label={
              <LabelComInfo
                label="Perfil Metabólico"
                tituloPopover="Perfil Metabólico de Crescimento"
                conteudoPopover="Permite selecionar um perfil pré-cadastrado. Se deixado em branco, o sistema utilizará o cálculo genérico padrão para filhotes em crescimento."
              />
            }
          >
            <Select
              allowClear
              loading={loading}
              options={perfisParaExibir}
              placeholder="Selecione um perfil de crescimento..."
            />
          </Form.Item>
        </Col>
      </Row>

      {mostrarFator && (
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              name="fatorCrescimento"
              label={
                <LabelComInfo
                  label="Fator de Crescimento"
                  tituloPopover="Fator da idade (FEDIAF, 2025, Tab. VII-10)"
                  conteudoPopover="Multiplica a manutenção do gato filhote. Até 4 meses: 2,0 a 2,5; de 4 a 9 meses: 1,75 a 2,0; de 9 a 12 meses: 1,5."
                />
              }
              extra={
                textoFaixa
                  ? `Idade usada: ${textoFaixa}.`
                  : meses != null && meses > 12
                    ? "O animal tem mais de 12 meses: a tabela da FEDIAF vai só até 1 ano."
                    : "Sem data de nascimento: informe o fator."
              }
              rules={[{ required: true, message: "Informe o fator" }]}
            >
              <InputNumber
                style={{ width: "100%" }}
                min={1.5}
                max={2.5}
                step={0.05}
                decimalSeparator=","
                placeholder="Ex: 2,25"
              />
            </Form.Item>
          </Col>
        </Row>
      )}

      <FormulaPreview
        tipoDieta={2}
        diretriz={diretriz}
        fatorCrescimento={fatorCrescimentoWatch}
        isGato={isGato}
        isCustomizado={false}
        multiplicadorCustom={multiplicadorCustom}
        potencia={potencia}
        pesoAtual={pesoAtualWatch}
        pesoObjetivo={Form.useWatch("pesoObjetivo", form)}
        perfilMetabolicoLabel={perfilMetabolicoLabel}
      />

      <Row gutter={16} className="mt-4">
        <Col xs={24} md={12}>
            <Form.Item
              name="multiplicadorEnergetico"
              label={
                <LabelComInfo
                  label="Multiplicador Customizado (K)"
                  tituloPopover="Fator Customizado"
                  conteudoPopover="Personaliza o multiplicador K na fórmula. Ex: Para gatos exóticos pode variar de 55 a 260."
                />
              }
              rules={[{ required: true, message: "Obrigatório" }]}
            >
              <InputNumber
                placeholder="Ex: 130"
                style={{ width: "100%" }}
                min={1}
                max={1000}
                step={0.5}
                decimalSeparator=","
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="potencia"
              label={
                <LabelComInfo
                  label="Potência Customizada (P)"
                  tituloPopover="Potência Customizada"
                  conteudoPopover="Sobrescreve a potência P da fórmula selecionada (Geralmente 0,75 para cães ou 0,67 para gatos)."
                />
              }
              rules={[{ required: true, message: "Obrigatório" }]}
            >
              <InputNumber
                placeholder="Ex: 0,75"
                style={{ width: "100%" }}
                min={0.1}
                max={2}
                step={0.01}
                decimalSeparator=","
              />
            </Form.Item>
          </Col>
      </Row>
    </div>
  );
};

export default FormCrescimento;
