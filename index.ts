const plugin = {
  namespace: 'external.echo',

  async init(): Promise<void> {
    console.log('[external.echo] initialized');
  },

  async destroy(): Promise<void> {
    console.log('[external.echo] destroyed');
  },
};

export default plugin;
