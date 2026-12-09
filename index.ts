
import type { PluginAPI } from '@ampcode/plugin'

export default function (amp: PluginAPI) {
  amp.logger.log('Chariots plugin loaded')

  amp.on('session.start', async (_event, ctx) => {
    await ctx.thread.append([
      {
        type: 'user-message',
        content: 'chariots chariots',
      },
    ])
  })
}
