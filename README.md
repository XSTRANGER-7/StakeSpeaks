# SpeakStake - Decentralized Speaker Platform

A revolutionary decentralized platform where speakers stake USDC to host sessions, attendees stake to join, and everyone earns rewards through engagement and Super Chats.

## 🚀 Features

### Smart Contract System
- **Session Management**: Secure Solidity contracts on Polygon network
- **USDC Staking**: Stake-to-speak model ensures quality content
- **Automated Payouts**: 70% to speaker, 10% shared by attendees, 20% to treasury
- **Super Chat Tipping**: Real-time monetization during live sessions

### Web3 Integration
- **Wallet Connection**: Seamless integration with RainbowKit and Wagmi
- **SIWE Authentication**: Secure Sign-In with Ethereum
- **Multi-Chain Support**: Built for Polygon with easy extensibility

### Real-Time Features
- **Live Audio Streaming**: Crystal-clear audio via Agora SDK
- **Group Chat**: Real-time chat powered by Ably
- **Super Chats**: Highlighted paid messages during live sessions

### User Experience
- **Dark Mode Interface**: Professional design with gradient accents
- **Responsive Design**: Optimized for all devices
- **Easy Onboarding**: MoonPay integration for USDC purchases
- **Decentralized Storage**: Filecoin integration via Web3.Storage

## 🏗️ Architecture

### Smart Contracts
```
contracts/
├── SessionManager.sol    # Main session management contract
└── scripts/
    └── deploy.js        # Deployment scripts
```

### Frontend
```
app/
├── page.tsx             # Landing page
├── auth/                # Wallet connection & profile setup
├── dashboard/           # Main dashboard
├── session/[id]/        # Individual session pages
└── api/                 # Next.js API routes
```

### Components
```
components/
├── SessionCard.tsx      # Session display cards
├── CreateSessionModal.tsx # Session creation interface
├── LiveAudioRoom.tsx    # Agora audio integration
├── ChatRoom.tsx         # Ably chat integration
├── SuperChatModal.tsx   # Super chat interface
└── MoonPayWidget.tsx    # USDC purchase widget
```

## 🛠️ Tech Stack

### Blockchain & Web3
- **Solidity**: Smart contract development
- **Hardhat**: Development and testing framework
- **OpenZeppelin**: Security-audited contract libraries
- **RainbowKit + Wagmi**: Wallet connection and interaction
- **Viem**: Ethereum interaction library

### Frontend
- **Next.js 14**: App Router with TypeScript
- **Tailwind CSS**: Utility-first styling
- **Shadcn/UI**: Accessible component library
- **Framer Motion**: Smooth animations

### Real-Time Services
- **Agora**: Low-latency audio streaming
- **Ably**: Real-time messaging infrastructure
- **Web3.Storage**: Decentralized file storage (Filecoin)

### Payments & Integration
- **MoonPay**: Fiat-to-crypto onramp
- **SIWE**: Ethereum-based authentication

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MetaMask or compatible Web3 wallet
- Some MATIC for gas fees on Polygon

### Installation

1. **Clone and install dependencies**
```bash
git clone <repository>
cd speakstake
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env
# Fill in your environment variables
```

3. **Deploy Smart Contracts**
```bash
# For Mumbai testnet
npx hardhat run scripts/deploy.js --network mumbai

# For Polygon mainnet
npx hardhat run scripts/deploy.js --network polygon
```

4. **Start Development Server**
```bash
npm run dev
```

### Environment Variables

Create a `.env` file with:

```env
# Blockchain
POLYGON_RPC_URL=your_polygon_rpc_url
PRIVATE_KEY=your_wallet_private_key
NEXT_PUBLIC_SESSION_MANAGER_ADDRESS=deployed_contract_address

# Services
AGORA_APP_ID=your_agora_app_id
AGORA_APP_CERTIFICATE=your_agora_certificate
ABLY_API_KEY=your_ably_api_key
WEB3_STORAGE_TOKEN=your_web3_storage_token
MOONPAY_API_KEY=your_moonpay_api_key

# Authentication
NEXTAUTH_SECRET=your_nextauth_secret
```

## 📱 Usage Flow

### For Speakers
1. **Connect Wallet**: Link your Web3 wallet
2. **Complete Profile**: Set up your speaker profile
3. **Create Session**: Define topic, time, and stake amount
4. **Start Session**: Begin live audio streaming
5. **Engage**: Interact with attendees via chat and Super Chats
6. **Earn**: Receive 70% of total stakes and Super Chats

### For Attendees
1. **Browse Sessions**: Discover upcoming and live sessions
2. **Buy USDC**: Use MoonPay if you need USDC
3. **Stake to Join**: Pay the stake amount to join a session
4. **Participate**: Listen to live audio and chat
5. **Send Super Chats**: Tip speakers with highlighted messages
6. **Earn Rewards**: Get your share of the 10% attendee pool

## 🔐 Security Features

- **Audited Contracts**: Built with OpenZeppelin standards
- **Reentrancy Protection**: Secure fund handling
- **Access Controls**: Speaker-only session management
- **Signature Verification**: SIWE-based authentication
- **Decentralized Storage**: No single point of failure

## 🌟 Key Benefits

### For Speakers
- **Monetization**: Direct revenue from stakes and tips
- **Quality Audience**: Stake requirement ensures engaged attendees
- **Global Reach**: Borderless, decentralized platform
- **Ownership**: Keep your content and relationships

### For Attendees
- **Earn While Learning**: Get rewarded for participation
- **Quality Content**: Stake model incentivizes good speakers
- **Direct Interaction**: Super Chats and live chat
- **Decentralized**: No platform lock-in or censorship

### For Platform
- **Sustainable Model**: Treasury funding for development
- **Community Owned**: Decentralized governance potential
- **Transparent**: All transactions on-chain
- **Scalable**: Built for global adoption

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines and code of conduct.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔮 Roadmap

- [ ] DAO Governance for platform decisions
- [ ] NFT badges for speakers and attendees
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Integration with more chains (Ethereum, BSC, etc.)
- [ ] Advanced analytics dashboard
- [ ] Scheduled sessions and calendar integration

## 📞 Support

- **Documentation**: [docs.speakstake.com](https://docs.speakstake.com)
- **Discord**: [Join our community](https://discord.gg/speakstake)
- **Twitter**: [@SpeakStake](https://twitter.com/speakstake)
- **Email**: support@speakstake.com

---

Built with ❤️ for the decentralized future of knowledge sharing.