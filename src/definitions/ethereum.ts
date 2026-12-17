import { mainnet as vmainnet, sepolia as vsepolia } from 'viem/chains'
import { EcoChain } from '../chain.interface'

/**
 * Ethereum Mainnet chain configuration
 * Extends viem's mainnet configuration with Eco-specific RPC URLs and contract addresses
 */
export const ethereum: EcoChain = {
  ...vmainnet,
  rpcUrls: {
    ...vmainnet.rpcUrls,
    alchemy: {
      http: ['https://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}'],
      webSocket: ['wss://eth-mainnet.g.alchemy.com/v2/${ALCHEMY_API_KEY}'],
    },
    infura: {
      http: ['https://mainnet.infura.io/v3/${INFURA_API_KEY}'],
      webSocket: ['wss://mainnet.infura.io/ws/v3/${INFURA_API_KEY}'],
    },
  },
  contracts: {
    ...vmainnet.contracts,
    hyperlaneMailbox: {
      address: '0xc005dc82818d67AF737725bD4bf75435d065D239',
    },
    layerZeroEndpointV2: {
      address: '0x1a44076050125825900e736c501f859c50fE728c',
    },
  },
  isCalderaChain: false,
  stables: {
    USDC: {
      address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
      decimals: 6,
    },
    USDT: {
      address: '0xdac17f958d2ee523a2206206994597c13d831ec7',
      decimals: 6,
    },
    oUSDT: {
      address: '0x1217bfe6c773eec6cc4a38b5dc45b92292b6e189',
      decimals: 6,
    },
    USDG: {
      address: '0xe343167631d89B6Ffc58B88d6b7fB0228795491D',
      decimals: 6,
    },
    USD1: {
      address: '0x8d0D000Ee44948FC98c9B98A4FA4921476f08B0d',
      decimals: 18,
    },
  },
}

/**
 * Ethereum Sepolia testnet chain configuration
 * Extends viem's Sepolia configuration with Eco-specific RPC URLs and contract addresses
 */
export const sepolia: EcoChain = {
  ...vsepolia,
  rpcUrls: {
    ...vsepolia.rpcUrls,
    alchemy: {
      http: ['https://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}'],
      webSocket: ['wss://eth-sepolia.g.alchemy.com/v2/${ALCHEMY_API_KEY}'],
    },
  },
  contracts: {
    ...vsepolia.contracts,
    hyperlaneMailbox: {
      address: '0xfFAEF09B3cd11D9b20d1a19bECca54EEC2884766',
    },
  },
  isCalderaChain: false,
}
