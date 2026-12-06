import { Tag, Typography } from "antd";
import { FaCat, FaDog } from 'react-icons/fa';

export const perfisSistema = [
  { label: "Admin", value: "ADMIN", cor: "gold" },
  { label: "Gestor", value: "GESTOR", cor: "blue" },
  { label: "Veterinário", value: "VETERINARIO", cor: "green" },
  { label: "Secretário", value: "SECRETARIO", cor: "green" },
  { label: "Técnico", value: "TECNICO", cor: "green" },
  { label: "Inativo", value: "INATIVO", cor: "red" },
];

/** Rótulo exibido do perfil ("VETERINARIO" -> "Veterinário"); o valor do enum não muda. */
export const getRotuloDoPerfil = (perfil) =>
  perfisSistema.find((p) => p.value === `${perfil}`.toUpperCase())?.label ?? perfil;

export const getCorDoPerfil = (perfil) => {
  const encontrado = perfisSistema.find(p => p.value === perfil.toUpperCase());
  return encontrado ? encontrado.cor : "default";
};

/**
 * Renderiza um conjunto de perfis como Tags coloridas.
 * @param {string[]} perfis - Uma lista de strings de perfil.
 * @returns {React.Component}
 */
export const renderPerfis = (perfis = []) => {
    if (!perfis || perfis.length === 0) {
        return <Typography.Text type="secondary">Nenhum perfil atribuído</Typography.Text>;
    }
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {perfis.map(perfil => (
                <Tag key={perfil} color={getCorDoPerfil(perfil)}>
                    {getRotuloDoPerfil(perfil)}
                </Tag>
            ))}
        </div>
    );
};

export const renderAnimais = (animais = []) => {
    if (!animais || animais.length === 0) {
        return <Typography.Text type="secondary">Nenhum animal associado</Typography.Text>;
    }
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {animais.map(animal => (
                <Tag
                    key={animal.id}
                    icon={animal.especie === 1 ? <FaDog /> : <FaCat />}
                    style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px' }}
                >
                    {animal.nome}
                </Tag>
            ))}
        </div>
    );
};
