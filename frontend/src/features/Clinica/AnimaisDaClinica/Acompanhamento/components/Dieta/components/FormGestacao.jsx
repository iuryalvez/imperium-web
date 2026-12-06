import React from "react";
import { Form, Row, Col, Select, InputNumber, Alert, Checkbox } from "antd";
import LabelComInfo from "../../../../../../../components/atoms/LabelComInfo";
import FormulaPreview from "./FormulaPreview";
import { useEffect } from "react";
import { DIRETRIZ, ESPECIE, TIPO_DIETA, perfilPadrao } from "../perfisMetabolicos";

const FormGestacao = ({ form, especie, perfis, loading, diretriz = DIRETRIZ.NRC }) => {
  const perfisParaExibir = perfis || [];
  const isGato = especie === 2 || String(especie).toLowerCase() === "gato";
  const isCao = especie === 1 || String(especie).toLowerCase() === "cao";
  const multiplicadorCustom = Form.useWatch("multiplicadorEnergetico", form);
  const potencia = Form.useWatch("potencia", form);
  const pesoAtualWatch = Form.useWatch("pesoAtual", form);
  const perfilMetabolicoId = Form.useWatch("perfilMetabolico", form);
  const hasAdicionalGestacaoCaoWatch = Form.useWatch("hasAdicionalGestacaoCao", form);

  const perfilSelecionado = perfisParaExibir.find((p) => p.value === perfilMetabolicoId);
  const perfilMetabolicoLabel = perfilSelecionado?.label;

  const isFediaf = diretriz === DIRETRIZ.FEDIAF;

  // Perfil padrão: a gestação da espécie na diretriz escolhida
  // (cadela 130 no NRC e 132 na FEDIAF; gata 140 × PC^0,67 nas duas).
  useEffect(() => {
    if (!perfilMetabolicoId && (perfis?.length > 0) && (isCao || isGato)) {
      const padrao = perfilPadrao(perfis, {
        tipoDieta: TIPO_DIETA.GESTACAO,
        especie: isGato ? ESPECIE.GATO : ESPECIE.CAO,
        diretriz,
      });
      if (padrao) form.setFieldValue("perfilMetabolico", padrao);
    }
  }, [isCao, isGato, perfilMetabolicoId, perfis, form, diretriz]);

  return (
    <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mb-4">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">
        Ajuste Específico de Gestação
      </h4>

      {isGato && (
        <Alert
          message="Recomendação: 140 × PC^0,67 (FEDIAF, 2025; NRC, 2006)"
          description="O perfil Gata em Gestação preenche K = 140 e P = 0,67. Os valores podem ser personalizados conforme a avaliação clínica."
          type="info"
          showIcon
          className="mb-4"
        />
      )}

      {isCao && (
        <Alert
          message="Gestação Fase Final (Cadelas)"
          description={
            isFediaf
              ? "A FEDIAF (2025, Tab. VII-8b) usa 132 × PC^0,75 nas 4 primeiras semanas e soma 26 × PC nas 5 últimas semanas da gestação. Marque a opção abaixo a partir da 5ª semana; ela também pode ser marcada em outro momento, se você julgar necessário."
              : "O NRC (2006) sugere que na fase final da gestação, a partir da 5ª semana de gestação (depois das 4 primeiras semanas após o acasalamento), seja adicionado um fator extra (26 × Peso) à equação base de manutenção escolhida. Você pode marcar a opção abaixo para forçar essa adição em qualquer momento, caso julgue necessário."
          }
          type="info"
          showIcon
          className="mb-4"
        />
      )}

      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Form.Item
            name="semanaGestacao"
            label={
              <LabelComInfo
                label="Semana de Gestação"
                tituloPopover="Tempo de Gestação"
                conteudoPopover={
                  isCao 
                  ? "Semanas após o acasalamento (1 a 9). Após a 4ª semana, as necessidades energéticas da cadela aumentam consideravelmente."
                  : "Semanas após o acasalamento (1 a 9)."
                }
              />
            }
            rules={
              isGato
                ? [{ required: true, message: "Obrigatório para gestação de gatas" }]
                : []
            }
          >
            <InputNumber
              placeholder="Ex: 5"
              style={{ width: "100%" }}
              min={1}
              max={9}
              step={1}
            />
          </Form.Item>
        </Col>
      </Row>

      {isCao && (
        <Form.Item name="hasAdicionalGestacaoCao" valuePropName="checked" className="mb-4">
          <Checkbox>
            Adicionar fator extra de Fase Final (+ 26 × Peso) ao cálculo
          </Checkbox>
        </Form.Item>
      )}

      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            name="perfilMetabolico"
            label={
              <LabelComInfo
                label="Perfil Metabólico"
                tituloPopover="Perfil Metabólico"
                conteudoPopover="Permite selecionar um perfil pré-cadastrado. O perfil Gata em Gestação preenche K e P com a recomendação (140 × PC^0,67). Para a cadela, o perfil de gestação preenche 130 (NRC, 2006) ou 132 (FEDIAF, 2025)."
              />
            }
          >
            <Select
              allowClear
              loading={loading}
              options={perfisParaExibir}
              placeholder="Selecione um perfil metabólico ou fórmula..."
            />
          </Form.Item>
        </Col>
      </Row>

      <FormulaPreview
        tipoDieta={4} // Gestacao
        isGato={isGato}
        isCustomizado={false}
        multiplicadorCustom={multiplicadorCustom}
        potencia={potencia}
        pesoAtual={pesoAtualWatch}
        perfilMetabolicoLabel={perfilMetabolicoLabel}
        hasAdicionalGestacaoCao={hasAdicionalGestacaoCaoWatch}
      />

      <Row gutter={16} className="mt-4">
        <Col xs={24} md={12}>
            <Form.Item
              name="multiplicadorEnergetico"
              label={
                <LabelComInfo
                  label="Multiplicador Customizado (K)"
                  tituloPopover="Fator Customizado"
                  conteudoPopover="Personaliza o multiplicador principal da fórmula."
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
                  conteudoPopover="Sobrescreve a potência (P) da equação. (Geralmente 0,75 para cães e 0,67 para gatos)."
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

export default FormGestacao;
