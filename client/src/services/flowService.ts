import api from './api'
import type { IFlow } from '@/interfaces/flow'
import type { SchemaNode } from '@/utils/flowFormatters'
import { AxiosError } from 'axios'
import type { TestFlowResult } from '@/interfaces/testFlow'

export type TCreateFlowPayload = Pick<IFlow, 'flowName' | 'flowDescription'>

export const createFlow = async (payload: TCreateFlowPayload): Promise<IFlow> => {
  try {
    const response = await api.post<IFlow>('/decision_flows', payload)

    return {
      ...response.data,
      createdAt: new Date(response.data.createdAt),
      updatedAt: new Date(response.data.updatedAt),
    }
  } catch {
    throw new Error('Failed to create flow. Please try again.')
  }
}

export const getFlows = async (): Promise<IFlow[]> => {
  try {
    const response = await api.get<IFlow[]>('/decision_flows')

    return response.data.map((flow) => ({
      ...flow,
      createdAt: new Date(flow.createdAt),
      updatedAt: new Date(flow.updatedAt),
    }))
  } catch {
    throw new Error('Failed to fetch flows. Please try again.')
  }
}

export const getFlowById = async (id: string): Promise<IFlow> => {
  try {
    const response = await api.get<IFlow>(`/decision_flows/${id}`)

    return {
      ...response.data,
      createdAt: new Date(response.data.createdAt),
      updatedAt: new Date(response.data.updatedAt),
    }
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.status === 404) {
        throw new Error('Decision flow not found.')
      }
      if (error.response?.status === 401 || error.response?.status === 403) {
        throw new Error('You do not have permission to access this flow.')
      }
    }
    throw new Error('Oops! An error occurred while fetching the flow. Please try again.')
  }
}

export const updateFlow = async (id: string, payload: Partial<TCreateFlowPayload>) => {
  try {
    await api.patch<IFlow>(`/decision_flows/${id}`, payload)
  } catch {
    throw new Error('Failed to update flow. Please try again.')
  }
}

export const deleteFlow = async (id: string): Promise<void> => {
  try {
    await api.delete(`/decision_flows/${id}`)
  } catch {
    throw new Error('Failed to delete flow. Please try again.')
  }
}

export const updateFlowNodes = async (id: string, nodes: SchemaNode[]): Promise<void> => {
  try {
    await api.put(`/decision_flows/${id}/nodes`, nodes)
  } catch {
    throw new Error('Failed to update flow nodes. Please try again.')
  }
}

export const evaluateFlow = async (
  id: string,
  variables: Record<string, unknown>,
): Promise<unknown> => {
  try {
    const response = await api.post(`/decision_flows/${id}/evaluate`, variables)
    return response.data
  } catch {
    throw new Error('Failed to run flow. Please try again.')
  }
}

export const testFlow = async (id: string): Promise<TestFlowResult> => {
  try {
    const response = await api.get(`/decision_flows/${id}/test`)
    return response.data as TestFlowResult
  } catch {
    throw new Error('Failed to test flow. Please try again.')
  }
}
