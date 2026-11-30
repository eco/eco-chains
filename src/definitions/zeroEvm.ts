import { EcoChain } from '../chain.interface'

export const zeroEvm: EcoChain = {
  id: 33002,
  name: 'Zero EVM',
  nativeCurrency: { name: 'ZRO', symbol: 'ZRO', decimals: 18 },
  rpcUrls: {
    // The network RPC requires authentication. Supply an Alchemy key for Zero reads.
    default: { http: [] },
    alchemy: {
      http: ['https://zerointerop-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}'],
      webSocket: [
        'wss://zerointerop-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}',
      ],
    },
  },
  blockExplorers: {
    default: {
      // The network explorer currently requires an authenticated session.
      name: 'Zero Explorer',
      url: 'https://explorer.evm.zero.layerzero.network',
    },
  },
  contracts: {
    multicall3: {
      address: '0xcA11bde05977b3631167028862bE2a173976CA11',
      blockCreated: 22371,
    },
  },
  isCalderaChain: false,
  testnet: false,
  stables: {
    // Zero EVM block 30418: symbol() returned USDT and decimals() returned 6.
    USDT0: {
      address: '0x779Ded0c9e1022225f8E0630b35a9b54bE713736',
      decimals: 6,
    },
  },
}
