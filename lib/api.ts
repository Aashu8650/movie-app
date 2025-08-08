import { Movie, SearchResponse, SearchFilters } from "@/types/movie";

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY || "48ab29ba";
const OMDB_BASE_URL = "https://www.omdbapi.com/";

export class OMDBService {
  private static async makeRequest(
    params: Record<string, string>
  ): Promise<any> {
    const url = new URL(OMDB_BASE_URL);
    url.searchParams.set("apikey", OMDB_API_KEY);

    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        url.searchParams.set(key, value);
      }
    });

    try {
      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  static async searchMovies(
    query: string,
    page: number = 1,
    filters: SearchFilters = {}
  ): Promise<SearchResponse> {
    const params: Record<string, string> = {
      s: query,
      page: page.toString(),
    };

    if (filters.type) {
      params.type = filters.type;
    }
    if (filters.year) {
      params.y = filters.year;
    }

    console.log("API Request params:", params);
    const response = await this.makeRequest(params);
    console.log("API Raw response:", response);

    if (response.Response === "False") {
      throw new Error(response.Error || "Search failed");
    }

    return response;
  }

  static async getMovieDetails(imdbID: string): Promise<Movie> {
    const response = await this.makeRequest({ i: imdbID });

    if (response.Response === "False") {
      throw new Error(response.Error || "Failed to fetch movie details");
    }

    return response;
  }

  // Demo data for development/testing
  static getDemoMovie(): Movie {
    return {
      Title: "Guardians of the Galaxy Vol. 2",
      Year: "2017",
      Rated: "PG-13",
      Released: "05 May 2017",
      Runtime: "136 min",
      Genre: "Action, Adventure, Comedy",
      Director: "James Gunn",
      Writer: "James Gunn, Dan Abnett, Andy Lanning",
      Actors: "Chris Pratt, Zoe Saldaña, Dave Bautista",
      Plot: "The Guardians struggle to keep together as a team while dealing with their personal family issues, notably Star-Lord's encounter with his father, the ambitious celestial being Ego.",
      Language: "English",
      Country: "United States",
      Awards: "Nominated for 1 Oscar. 15 wins & 60 nominations total",
      Poster:
        "https://m.media-amazon.com/images/M/MV5BNWE5MGI3MDctMmU5Ni00YzI2LWEzMTQtZGIyZDA5MzQzNDBhXkEyXkFqcGc@._V1_SX300.jpg",
      Ratings: [
        { Source: "Internet Movie Database", Value: "7.6/10" },
        { Source: "Rotten Tomatoes", Value: "85%" },
        { Source: "Metacritic", Value: "67/100" },
      ],
      Metascore: "67",
      imdbRating: "7.6",
      imdbVotes: "802,014",
      imdbID: "tt3896198",
      Type: "movie",
      DVD: "N/A",
      BoxOffice: "$389,813,101",
      Production: "N/A",
      Website: "N/A",
      Response: "True",
    };
  }
}
