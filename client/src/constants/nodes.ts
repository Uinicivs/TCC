import ConditionalNodeConfig from '@/components/flows/show/ConditionalNodeConfig.vue'
import StartNodeConfig from '@/components/flows/show/StartNodeConfig.vue'
import EndNodeConfig from '@/components/flows/show/EndNodeConfig.vue'

import type { IMappedNodes } from '@/interfaces/node'

export const nodes: Record<string, IMappedNodes> = {
  start: {
    name: 'Start',
    description: 'Defines the start of the flow.',
    type: 'start',
    icon: 'pi-circle',
    extraClasses: 'text-emerald-500',
    configComponent: StartNodeConfig,
  },

  conditional: {
    name: 'Conditional',
    description: 'Defines the next path based on the evaluated rule.',
    type: 'conditional',
    icon: 'pi-stop',
    extraClasses: 'text-amber-500 rotate-45',
    configComponent: ConditionalNodeConfig,
  },
  end: {
    name: 'End',
    description: 'Ends the flow at this point.',
    type: 'end',
    icon: 'pi-circle',
    extraClasses: 'text-red-500',
    configComponent: EndNodeConfig,
  },
}
