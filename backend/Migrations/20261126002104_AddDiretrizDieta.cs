using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace backend.Migrations
{
    /// <inheritdoc />
    public partial class AddDiretrizDieta : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Diretriz",
                table: "Dietas",
                type: "integer",
                nullable: false,
                // As dietas que já existem foram calculadas pelo NRC (2006): DiretrizNutricional.NRC = 1.
                defaultValue: 1);

            migrationBuilder.AddColumn<double>(
                name: "FatorCrescimento",
                table: "Dietas",
                type: "double precision",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Diretriz",
                table: "Dietas");

            migrationBuilder.DropColumn(
                name: "FatorCrescimento",
                table: "Dietas");
        }
    }
}
