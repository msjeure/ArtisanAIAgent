# How to Run the App

## Quick Start

1. **Install dependencies** (already done):
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   - Open `.env.local` file
   - Replace `your_openai_api_key_here` with your actual OpenAI API key
   - Get your API key from: https://platform.openai.com/api-keys

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - Go to: http://localhost:3000

## Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Node Version Warning
If you see warnings about Node version, the app requires Node.js 18+:
- Check your version: `node --version`
- Update Node.js if needed (use nvm or download from nodejs.org)

### API Key Issues
- Make sure your OpenAI API key is valid
- Ensure the `.env.local` file exists and contains `OPENAI_API_KEY=your_key`
- The app will not work without a valid API key

### Port Already in Use
If port 3000 is busy, Next.js will automatically try the next available port (3001, 3002, etc.)

