import { HTTPClient } from "./client";

// Rotas do SprintController: [Route("api/[controller]")]
// O baseURL do HTTPClient deve terminar em /api (ex.: https://localhost:7001/api).

const SprintAPI = {

    async obterAsync(sprintId)
    {
        try
        {
            const response = await HTTPClient.get(`/api/Sprint/${sprintId}`);
            return response.data;
        }
        catch (error)
        {
            console.error("Erro ao obter sprint: ", error);
            throw error;
        }
    },


    async listarAsync()
    {
        try
        {
            const response = await HTTPClient.get(`/api/Sprint`);
            return response.data;
        }
        catch (error)
        {
            console.error("Erro ao listar sprints: ", error);
            throw error;
        }
    },


    async criarAsync(nome, projetoId, dataInicio, dataFinal, situacao)
    {
        try
        {
            const sprintCriar = {
                Nome: nome,
                ProjetoId: Number(projetoId),
                DataInicio: dataInicio,
                DataFinal: dataFinal,
                Situacao: situacao
            };
            const response = await HTTPClient.post(`/api/Sprint`, sprintCriar);
            return response.data;
        }
        catch (error)
        {
            console.error("Erro ao criar sprint:", {
                url: (error.config?.baseURL || "") + (error.config?.url || ""),
                metodo: error.config?.method,
                status: error.response?.status,
                resposta: error.response?.data,
            });
            throw error;
        }
    },


    async atualizarAsync(sprintId, nome, projetoId, dataInicio, dataFinal, situacao)
    {
        try
        {
            const sprintAtualizar = {
                Nome: nome,
                ProjetoId: Number(projetoId),
                DataInicio: dataInicio,
                DataFinal: dataFinal,
                Situacao: situacao
            };
            const response = await HTTPClient.put(`/api/Sprint/${sprintId}`, sprintAtualizar);
            return response.data;
        }
        catch (error)
        {
            console.error("Erro ao atualizar sprint: ", error);
            throw error;
        }
    },


    async deletarAsync(sprintId)
    {
        try
        {
            const response = await HTTPClient.delete(`/api/Sprint/${sprintId}`);
            return response.data;
        }
        catch (error)
        {
            console.error("Erro ao deletar sprint: ", error);
            throw error;
        }
    },

};

export default SprintAPI;