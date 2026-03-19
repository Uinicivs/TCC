import type { IStep } from '@/interfaces/tutorial'

import createFlow from '@/assets/gifs/createFlow.gif'
import rightClickMenu from '@/assets/gifs/rightClickMenu.gif'
import toggleMode from '@/assets/gifs/toggleMode.gif'
import createNodeFlow from '@/assets/gifs/createNodeFlow.gif'
import testFlow from '@/assets/gifs/testFlow.gif'
import executeFlow from '@/assets/gifs/executeFlow.gif'

export const homeTutorial: IStep[] = [
  {
    targetId: 'body',
    title: 'Welcome to Rulify! 🎉',
    align: 'center',
    description: [
      'This is your control center! On this screen, you manage all your decision flows.',
      'Let\'s take a quick tour so you can get the most out of the platform.',
    ],
  },
  {
    targetId: 'create-flow-button',
    title: 'Creating New Flows ✨',
    imagePath: createFlow,
    description: [
      'Click this button to create a new decision flow. You can create up to 10 different flows.',
      'Each flow can represent a business rule, process, or automated decision logic.',
    ],
    align: 'start',
    side: 'top',
  },
  {
    targetId: 'view-mode-toggle',
    title: 'View Modes 👀',
    imagePath: toggleMode,
    description:
      'Prefer to see your flows as cards or in a table? Use this selector to switch display modes. Your preference is saved automatically!',
    align: 'start',
    side: 'right',
  },
  {
    targetId: 'body',
    title: 'Your Flows 📋',
    description:
      'All your created flows are listed here. You can view details such as name, description, and last updated date for each flow.',
    align: 'center',
  },
  {
    targetId: 'flow-cards-grid',
    title: 'Accessing a Flow 🖱️',
    description:
      'Click any card to open and view the full flow. You will be redirected to the visual editor where you can view and edit all nodes and connections.',
    align: 'center',
    side: 'top',
  },
  {
    targetId: 'flow-cards-grid',
    title: 'Super Important Tip! ⚡',
    imagePath: rightClickMenu,
    description: [
      'Right-click any flow to open a special menu.',
      'This is the fastest way to manage your flows!',
    ],
    align: 'start',
    side: 'over',
  },
  {
    targetId: 'help-button',
    title: 'I\'m Always Here! 💡',
    description:
      'If you need to revisit this tutorial anytime, just click the help button (?) in the top-right corner. Now you are ready to create amazing flows!',
    align: 'end',
    side: 'bottom',
  },
]

export const flowEditorTutorial: IStep[] = [
  {
    targetId: 'flow-editor-canvas',
    title: 'Welcome to the Flow Editor! 🛠️',
    description: [
      'This is the heart of Rulify! Here you create and visualize your decision flows in a visual and intuitive way.',
      'Let\'s explore all available features.',
    ],
    align: 'center',
  },
  {
    targetId: 'back-button',
    title: 'Back to Home 🏠',
    description:
      'Use this button to return to the home screen. Don\'t worry, all your changes are saved automatically!',
    align: 'start',
    side: 'bottom',
  },
  {
    targetId: 'body',
    title: 'Creating Your First Node',
    imagePath: createNodeFlow,
    description: [
      'Every flow starts with an initial node. Click this button to add the first node to your flow.',
      'You can choose between different types: Start, Conditional, or End.',
    ],
    align: 'center',
  },
  {
    targetId: 'flow-background',
    title: 'Flow Canvas 🎨',
    description: [
      'This is the workspace where your nodes and connections appear.',
      'You can drag nodes to arrange them however you like. The layout is fully customizable!',
    ],
    align: 'center',
  },
  {
    targetId: 'flow-controls',
    title: 'View Controls 🔍',
    description: [
      'Use these controls to navigate the flow:',
      '• Zoom In/Out: Zoom in or out',
      '• Fit View: Adjust zoom to see the whole flow',
    ],
    align: 'end',
    side: 'left',
  },
  {
    targetId: 'test-flow-button',
    title: 'Testing Your Flow ✨',
    imagePath: testFlow,
    description: [
      'Before running in production, test your flow! Click here to simulate different scenarios.',
      'You can see which paths are reachable and identify possible logic issues.',
    ],
    align: 'end',
    side: 'top',
  },
  {
    targetId: 'execute-flow-button',
    title: 'Running the Flow 🚀',
    imagePath: executeFlow,
    description: [
      'When your flow is ready, click here to run it!',
      'You will provide input values and receive the result based on the logic you created.',
    ],
    align: 'end',
    side: 'top',
  },
  {
    targetId: 'body',
    title: 'Important Tips! 💡',
    description: [
      '• Start Nodes: Define flow input variables',
      '• Conditional Nodes: Create branches based on rule expressions',
      '• End Nodes: Define the final flow results',
      'Right-click nodes to edit, duplicate, or delete',
      'Changes are saved automatically',
    ],
    align: 'center',
  },
  {
    targetId: 'flow-editor-canvas',
    title: 'Want to See It in Action? 🎬',
    description: [
      'We prepared a complete video showing step by step how to create, configure, test, and run a decision flow.',
    ],
    align: 'center',
    link: {
      url: 'https://youtu.be/STzLSFdqOPY',
      label: 'Watch Tutorial on YouTube',
    },
  },
  {
    targetId: 'flow-editor-canvas',
    title: 'Ready to Start! 🎯',
    description:
      'Now you know all the tools to create amazing flows. Start by adding your first node and build your business logic visually!',
    align: 'center',
  },
]
