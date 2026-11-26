import React from "react";
import { Button, Dropdown, Grid } from "antd";
import { DownloadOutlined, FileExcelOutlined, FilePdfOutlined } from "@ant-design/icons";
import { FORMATOS } from "./formatacaoExportacao";

/**
 * Botão "Exportar" com menu PDF / Excel. No celular mostra só o ícone.
 * Props: onExportar(formato) com "pdf" ou "xlsx"; carregando; rotulo (padrão "Exportar").
 */
const BotaoExportar = ({ onExportar, carregando = false, rotulo = "Exportar", tamanho }) => {
  const compacto = Grid.useBreakpoint().md === false;
  const itens = [
    { key: FORMATOS.PDF, icon: <FilePdfOutlined />, label: "PDF" },
    { key: FORMATOS.EXCEL, icon: <FileExcelOutlined />, label: "Excel (.xlsx)" },
  ];

  return (
    <Dropdown
      trigger={["click"]}
      disabled={carregando}
      menu={{ items: itens, onClick: ({ key }) => onExportar(key) }}
    >
      <Button icon={<DownloadOutlined />} loading={carregando} size={tamanho} aria-label={rotulo}>
        {compacto ? null : carregando ? "Gerando..." : rotulo}
      </Button>
    </Dropdown>
  );
};

export default BotaoExportar;
