const API_URL = "api/agendamentos.php";

const form = document.getElementById("form-agendamento");
const lista = document.getElementById("lista-agendamentos");
const tituloForm = document.getElementById("titulo-form");
const btnSalvar = document.getElementById("btn-salvar");
const btnCancelar = document.getElementById("btn-cancelar");

document.addEventListener("DOMContentLoaded", carregarAgendamentos);

async function carregarAgendamentos() {
    try {
        const resposta = await fetch(API_URL);
        const dados = await resposta.json();

        lista.innerHTML = "";

        if (!dados || dados.length === 0) {
            lista.innerHTML = `<tr><td colspan="5">Nenhum serviço agendado ainda.</td></tr>`;
            return;
        }

        dados.forEach(item => {
            const dataFormatada = item.data_horario.replace("T", " às ");
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${dataFormatada}</td>
                <td><strong>${item.cliente}</strong><br><small>${item.telefone}</small></td>
                <td>${item.veiculo}<br><small>${item.placa.toUpperCase()}</small></td>
                <td>${item.problema}</td>
                <td>
                    <button class="btn-editar" onclick='prepararEdicao(${JSON.stringify(item)})'>Editar</button>
                </td>
            `;
            lista.appendChild(tr);
        });
    } catch (erro) {
        lista.innerHTML = `<tr><td colspan="5">Erro ao carregar dados. Verifique a conexão com o Supabase.</td></tr>`;
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("agendamento-id").value;
    const payload = {
        cliente: document.getElementById("cliente").value.trim(),
        telefone: document.getElementById("telefone").value.trim(),
        data_horario: document.getElementById("data_horario").value,
        veiculo: document.getElementById("veiculo").value.trim(),
        placa: document.getElementById("placa").value.trim().toUpperCase(),
        problema: document.getElementById("problema").value.trim()
    };

    const metodo = id ? "PATCH" : "POST";
    const url = id ? `${API_URL}?id=${id}` : API_URL;

    btnSalvar.disabled = true;
    btnSalvar.textContent = "Salvando...";

    await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    });

    resetarFormulario();
    carregarAgendamentos();
});

function prepararEdicao(item) {
    document.getElementById("agendamento-id").value = item.id;
    document.getElementById("cliente").value = item.cliente;
    document.getElementById("telefone").value = item.telefone;
    document.getElementById("data_horario").value = item.data_horario;
    document.getElementById("veiculo").value = item.veiculo;
    document.getElementById("placa").value = item.placa;
    document.getElementById("problema").value = item.problema;

    tituloForm.textContent = `Editando Agendamento #${item.id}`;
    btnSalvar.textContent = "Salvar Alterações";
    btnCancelar.classList.remove("oculto");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

btnCancelar.addEventListener("click", resetarFormulario);

function resetarFormulario() {
    form.reset();
    document.getElementById("agendamento-id").value = "";
    tituloForm.textContent = "Novo Agendamento";
    btnSalvar.textContent = "Agendar Serviço";
    btnSalvar.disabled = false;
    btnCancelar.classList.add("oculto");
}