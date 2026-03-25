export const buildCaptureModal = (recentDecisions: any[] = []) => {
  const blocks: any[] = [
    { type: 'input', block_id: 'title_block', label: { type: 'plain_text', text: 'Title' }, element: { type: 'plain_text_input', action_id: 'title_input' } },
    { type: 'input', block_id: 'context_block', label: { type: 'plain_text', text: 'Context' }, element: { type: 'plain_text_input', action_id: 'context_input', multiline: true } },
    { type: 'input', block_id: 'category_block', label: { type: 'plain_text', text: 'Category' }, element: { type: 'static_select', action_id: 'category_select', options: [
      { text: { type: 'plain_text', text: 'Infrastructure' }, value: 'infrastructure' },
      { text: { type: 'plain_text', text: 'People' }, value: 'people' },
      { text: { type: 'plain_text', text: 'Product' }, value: 'product' },
      { text: { type: 'plain_text', text: 'Finance' }, value: 'finance' },
      { text: { type: 'plain_text', text: 'Security' }, value: 'security' },
      { text: { type: 'plain_text', text: 'Process' }, value: 'process' }
    ] } },
  ];

  if (recentDecisions.length > 0) {
    blocks.push({
      type: 'section',
      text: { type: 'mrkdwn', text: `*Recent Decisions:*\n${recentDecisions.slice(-5).map(d => `• ${d.title}`).join('\n')}` }
    });
  }

  return {
    type: 'modal',
    callback_id: 'capture_decision',
    title: { type: 'plain_text', text: 'Log Decision' },
    submit: { type: 'plain_text', text: 'Save' },
    blocks,
  };
};
