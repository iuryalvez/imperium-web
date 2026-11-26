using Microsoft.AspNetCore.Mvc;
using backend.Domain.Utils;
using Microsoft.AspNetCore.Authorization;

using backend.Domain.Auth.Extensions;

using backend.Domain.GestaoClinica.DTOs;
using backend.Domain.GestaoClinica.DTOs.Dashboard;
using backend.Domain.GestaoClinica.Interfaces;

namespace backend.Domain.GestaoClinica.Controllers
{
    [ApiController]
    [Route("api")]
    public class ClinicaController : ControllerBase
    {
        private readonly ILogger<ClinicaController> _logger;
        private readonly IClinicaService _clinicaService;
        public ClinicaController(ILogger<ClinicaController> logger,
                                 IClinicaService clinicaService)
        {
            _clinicaService = clinicaService;
            _logger = logger;
        }

        [HttpGet("sistema/clinicas")]
        [Authorize(Policy = "GerenciaSistema")]
        public async Task<IActionResult> GetAll([FromQuery] ClinicaFiltro filtro)
        {
            return Ok(await _clinicaService.ListarAsync(filtro));
        }

        [HttpGet("sistema/clinicas/opcoes")]
        [Authorize(Policy = "GerenciaSistema")]
        public async Task<IActionResult> GetOpcoes([FromQuery] string? busca)
        {
            return Ok(await _clinicaService.ListarOpcoesAsync(busca));
        }

        [HttpGet("sistema/clinicas/{clinicaId}")]
        [Authorize(Policy = "GerenciaSistema")]
        public async Task<IActionResult> GetById(int clinicaId)
        {
            var clinica = await _clinicaService.GetByIdAsync(clinicaId);
            if (clinica == null) return NotFound();
            return Ok(clinica);
        }

        [HttpPost("sistema/clinicas/cadastrar")]
        [Authorize(Policy = "GerenciaSistema")]
        public async Task<IActionResult> Create([FromBody] CadastrarClinicaDto dto)
        {
            var result = await _clinicaService.CreateAsync(dto);
            if (!result.Succeeded) return this.Falha(result);

            var clinicaDto = (GetClinicaDto)result.Data;
            return CreatedAtAction(nameof(GetById), new { clinicaId = clinicaDto.Id }, clinicaDto);
        }

        [HttpPut("sistema/clinicas/editar")]
        [Authorize(Policy = "GerenciaSistema")]
        public async Task<IActionResult> Update([FromBody] EditarClinicaAdminDto dto)
        {
            var result = await _clinicaService.UpdateClinicaAsync(dto);
            if (!result.Succeeded) return this.Falha(result);
            return NoContent();
        }


        [HttpDelete("sistema/clinicas/{clinicaId}")]
        [Authorize(Policy = "GerenciaSistema")]
        public async Task<IActionResult> Delete(int clinicaId)
        {
            var result = await _clinicaService.DeleteAsync(clinicaId);
            if (!result.Succeeded) return this.Falha(result);
            return NoContent();
        }

        [HttpGet("clinica/dashboard")]
        [Authorize(Policy = "GerenciaClinica")]
        public async Task<IActionResult> GetPerfilDashboard()
        {
            var clinicaId = User.GetClaimValue<int>("clinicaId");
            if (clinicaId <= 0)
            {
                return Forbid();
            }

            var result = await _clinicaService.GetClinicaDashboardAsync(clinicaId);

            if (!result.Succeeded) return this.Falha(result);

            return Ok(result);
        }

        /// <summary>
        /// Identificação e contato da clínica do token, para o cabeçalho das exportações (PDF e Excel).
        /// Liberado a todos os perfis da clínica; não aceita id: a clínica vem sempre do token.
        /// </summary>
        [HttpGet("clinica/identificacao")]
        [Authorize(Policy = "VisualizaTudo")]
        [ProducesResponseType(typeof(ServiceResult), 200)]
        [ProducesResponseType(typeof(ServiceResult), 404)]
        public async Task<IActionResult> GetIdentificacao()
        {
            var clinicaId = User.GetClaimValue<int>("clinicaId");
            if (clinicaId <= 0)
            {
                return Forbid();
            }

            var result = await _clinicaService.ObterIdentificacaoAsync(clinicaId);
            if (!result.Succeeded) return this.Falha(result);

            return Ok(result);
        }

        [HttpPut("clinica/editar")]
        [Authorize(Policy = "GerenciaClinica")]
        public async Task<IActionResult> UpdateOwnClinica([FromBody] EditarClinicaDto dto)
        {
            // Obtém o ID da clínica de forma segura a partir do token do usuário logado
            var clinicaId = User.GetClaimValue<int>("clinicaId");
            if (clinicaId <= 0)
            {
                return Forbid();
            }

            var result = await _clinicaService.UpdateOwnClinicAsync(clinicaId, dto);

            // Retorna a resposta com base no resultado do serviço
            if (!result.Succeeded) return this.Falha(result); // 404 não encontrada, 409 CNPJ em uso, 400 validação

            return Ok(result); // Ou NoContent() para uma resposta 204
        }
    }
}