import { buildCaptureModal } from '../modals/captureModal';
import { getDecisions } from '../../db/decisions';

export const handleLogDecisionShortcut = async ({ ack, shortcut, client }: any) => {
  await ack();
  try {
    const recent = await getDecisions('default-workspace');
    const modal = buildCaptureModal(recent);
    await client.views.open({
      trigger_id: shortcut.trigger_id,
      view: modal,
    });
  } catch (error) {
    console.error('Error opening modal:', error);
  }
};
