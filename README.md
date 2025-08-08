# Movie Explorer

A responsive web application that allows users to search and browse movies/series using the OMDb API. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🔍 **Search & Display**: Search for movies and TV series with real-time results
- 🎯 **Advanced Filters**: Filter by type (Movie/Series) and year of release
- 📱 **Responsive Design**: Fully responsive for desktop and mobile devices
- 🎬 **Movie Details**: Comprehensive movie information in a beautiful modal
- 📄 **Pagination**: Navigate through search results with smooth pagination
- ✨ **Smooth Animations**: Beautiful UI transitions and hover effects
- 🎨 **Modern UI**: Clean, polished interface with excellent UX

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API**: OMDb API

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd MovieApplication
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Set up environment variables:

```bash
cp .env.local.example .env.local
```

4. Get your OMDb API key:

   - Visit [OMDb API](http://www.omdbapi.com/apikey.aspx)
   - Sign up for a free API key
   - Add your API key to `.env.local`:

   ```
   NEXT_PUBLIC_OMDB_API_KEY=your_api_key_here
   ```

5. Run the development server:

```bash
npm run dev
# or
yarn dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Search Movies

- Type a movie or series name in the search bar
- Results will appear automatically as you type (with debouncing)
- Use filters to narrow down results by type and year

### View Movie Details

- Click on any movie card to view detailed information
- The modal shows comprehensive movie data including:
  - Plot summary
  - Cast and crew
  - Ratings from multiple sources
  - Awards and nominations
  - Additional metadata

### Navigation

- Use pagination controls to browse through multiple pages of results
- Each page displays 10 results as per OMDb API requirements

## Project Structure

```
MovieApplication/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── LoadingSpinner.tsx
│   ├── MovieCard.tsx
│   ├── MovieDetailsModal.tsx
│   ├── Pagination.tsx
│   └── SearchBar.tsx
├── lib/                   # Utility functions
│   └── api.ts            # OMDb API service
├── types/                 # TypeScript type definitions
│   └── movie.ts
├── public/               # Static assets
└── package.json
```

## API Integration

The application uses the OMDb API for movie data:

- **Search Endpoint**: `https://www.omdbapi.com/?s={query}&page={page}&type={type}&y={year}`
- **Details Endpoint**: `https://www.omdbapi.com/?i={imdbID}`

### Demo Mode

If no API key is provided, the application runs in demo mode with mock data for testing purposes.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Environment Variables

| Variable                   | Description       | Required             |
| -------------------------- | ----------------- | -------------------- |
| `NEXT_PUBLIC_OMDB_API_KEY` | Your OMDb API key | Yes (for production) |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [OMDb API](http://www.omdbapi.com/) for providing the movie data
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
