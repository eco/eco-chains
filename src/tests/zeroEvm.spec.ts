import { EcoChains } from '../eco.chains'

describe('Zero EVM', () => {
  it('exposes the mainnet USDT0 balance token and Alchemy transports', () => {
    const chains = new EcoChains({ alchemyKey: 'test-key' })
    expect(chains.getEvmMainnetChains().map(({ id }) => id)).toContain(33002)
    expect(chains.getChain(33002)).toMatchObject({
      nativeCurrency: { symbol: 'ZRO', decimals: 18 },
      contracts: {
        multicall3: {
          address: '0xcA11bde05977b3631167028862bE2a173976CA11',
          blockCreated: 22371,
        },
      },
    })
    expect(chains.getStablesForChain(33002)).toEqual({
      USDT0: {
        address: '0x779Ded0c9e1022225f8E0630b35a9b54bE713736',
        decimals: 6,
      },
    })
    expect(
      chains.getRpcUrlsForChain(33002, { preferredProviders: ['alchemy'] }),
    ).toEqual([
      'wss://zerointerop-mainnet.g.alchemy.com/v2/test-key',
      'https://zerointerop-mainnet.g.alchemy.com/v2/test-key',
    ])
  })

  it('keeps Alchemy endpoints scoped to the configured client', () => {
    const first = new EcoChains({ alchemyKey: 'first-key' })
    const second = new EcoChains({ alchemyKey: 'second-key' })
    const withoutKey = new EcoChains({})
    const options = { isWebSocketEnabled: false }

    expect(first.getRpcUrlsForChain(33002, options)).toEqual([
      'https://zerointerop-mainnet.g.alchemy.com/v2/first-key',
    ])
    expect(withoutKey.getRpcUrlsForChain(33002)).toEqual([])
    expect(second.getRpcUrlsForChain(33002, options)).toEqual([
      'https://zerointerop-mainnet.g.alchemy.com/v2/second-key',
    ])
  })
})
