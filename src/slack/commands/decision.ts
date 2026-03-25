export const handleDecisionCommand = async ({ ack, command, say }: any) => {
  await ack();
  const query = command.text || '';
  await say(`Searching for decisions matching: "${query}"`);
};
