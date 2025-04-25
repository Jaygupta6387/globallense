import { getNewsByCategory, getNewsById, getNewsByIds, getRelatedNews } from "@/lib/db-service"

// Keep the mock data for fallback or development without a database
const mockNews = [
  {
    id: "1",
    title: "Global Climate Summit Reaches Historic Agreement",
    summary:
      "World leaders have reached a landmark agreement at the Global Climate Summit, pledging to reduce carbon emissions by 50% by 2030.",
    content:
      'In a historic move that signals a major shift in global climate policy, world leaders from over 190 countries have reached a landmark agreement at the Global Climate Summit. The agreement, which was signed after marathon negotiations that lasted for more than 48 hours, commits nations to reducing their carbon emissions by 50% by the year 2030.\n\nThe agreement also includes provisions for financial aid to developing nations to help them transition to cleaner energy sources and adapt to the impacts of climate change. Developed nations have pledged $100 billion annually to support this initiative.\n\n"This is a turning point in our fight against climate change," said UN Secretary-General António Guterres. "For the first time, we have a truly global commitment to drastically reduce emissions and work towards a sustainable future."\n\nEnvironmental activists have cautiously welcomed the agreement, though many argue that even more ambitious targets are needed to prevent the worst effects of climate change. The agreement will come into effect in 2023, giving countries time to develop detailed implementation plans.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Jane Smith",
    publishedAt: "2023-04-15T09:30:00Z",
    category: "international",
  },
  {
    id: "2",
    title: "National Elections Set for October 10",
    summary:
      "The Election Commission has announced that national elections will be held on October 10, with campaigning to begin next month.",
    content:
      'The Election Commission announced today that national elections will be held on October 10 this year. The announcement comes after weeks of speculation about the timing of the polls.\n\nAccording to the Chief Election Commissioner, nomination papers can be filed from September 1 to September 8, with scrutiny to be completed by September 15. Campaigning will officially begin on September 20 and continue until October 8, with a mandatory silence period of 48 hours before polling day.\n\n"We are fully prepared to conduct free and fair elections across the country," the Chief Election Commissioner said at a press conference. "We have already begun the process of updating voter lists and training polling staff."\n\nPolitical parties have welcomed the announcement and have started preparing their manifestos and candidate lists. The ruling party is expected to campaign on its economic record, while opposition parties are likely to focus on issues such as inflation, unemployment, and governance.\n\nAnalysts predict a closely contested election, with several key battleground states likely to determine the final outcome. Voter turnout is expected to be high, with an estimated 70% of eligible voters likely to cast their ballots.',
    image: "/placeholder.svg?height=400&width=600",
    author: "John Doe",
    publishedAt: "2023-04-14T14:45:00Z",
    category: "national",
  },
  {
    id: "3",
    title: "Cricket Team Wins Series Against Australia",
    summary:
      "The national cricket team has won the five-match series against Australia 3-1, with one match ending in a draw.",
    content:
      'In a stunning display of skill and determination, the national cricket team has clinched the five-match series against Australia with a commanding 3-1 victory. The final match, which ended yesterday, saw the home team winning by 7 wickets.\n\nThe series victory is particularly significant as it comes against Australia, which is ranked among the top teams in world cricket. The win also improves the team\'s standing in the World Test Championship, boosting their chances of making it to the final.\n\nCaptain Rahul Sharma was named Player of the Series for his outstanding performance with both bat and ball. Sharma scored 412 runs across the five matches, including two centuries, and also took 12 wickets with his off-spin bowling.\n\n"This is a team effort," Sharma said at the post-match presentation. "Everyone contributed at crucial moments, and that\'s what made the difference. We had a plan for each Australian player, and we executed those plans perfectly."\n\nThe team\'s coach praised the players\' resilience, particularly after losing the first match of the series. "The way we bounced back after that first defeat shows the character of this team," he said. "We never lost belief in our abilities, and we kept improving with each match."\n\nThe team will now prepare for an upcoming tour of England, which begins next month.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Sarah Johnson",
    publishedAt: "2023-04-13T18:20:00Z",
    category: "cricket",
  },
  {
    id: "4",
    title: "Heavy Rainfall Expected in Coastal Regions",
    summary:
      "Meteorological Department has issued a warning for heavy rainfall in coastal regions over the next 48 hours.",
    content:
      'The Meteorological Department has issued a warning for heavy rainfall in coastal regions over the next 48 hours. The department predicts that some areas could receive up to 200mm of rainfall, which could lead to flooding in low-lying areas.\n\n"We are advising residents in coastal areas to take necessary precautions," said the Chief Meteorologist. "There is a risk of flash floods, especially in urban areas with poor drainage systems."\n\nLocal authorities have been put on high alert and emergency response teams have been deployed to vulnerable areas. Residents have been advised to avoid unnecessary travel during heavy rainfall and to stay away from rivers and streams that might overflow.\n\nThe heavy rainfall is attributed to a low-pressure system that has developed over the ocean and is moving towards the coast. The system is expected to bring not only heavy rain but also strong winds, with speeds of up to 60 km/h.\n\nFishermen have been advised not to venture into the sea during this period. The Coast Guard has also been put on standby for any emergency rescue operations that might be needed.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Michael Brown",
    publishedAt: "2023-04-12T10:15:00Z",
    category: "weather",
  },
  {
    id: "5",
    title: "New Political Alliance Formed Ahead of Elections",
    summary:
      "Three major opposition parties have announced the formation of a new political alliance to contest the upcoming elections.",
    content:
      'In a significant political development, three major opposition parties have announced the formation of a new alliance to contest the upcoming national elections. The alliance, named \'United Front for Change\', was announced at a joint press conference held yesterday.\n\nThe leaders of the three parties said that they have set aside their differences to work together towards the common goal of defeating the ruling party. They also released a common minimum program that outlines their shared vision for the country\'s future.\n\n"This alliance represents the aspirations of millions of citizens who want change," said the leader of the largest opposition party. "We are committed to addressing the pressing issues facing our nation, from economic challenges to social justice."\n\nPolitical analysts see this as a major challenge to the ruling party, which has been in power for the last decade. The alliance brings together parties with different ideological backgrounds but similar opposition to the current government\'s policies.\n\nThe ruling party has dismissed the alliance as an "opportunistic coalition" that lacks a coherent vision. "These parties have nothing in common except their desire for power," said a spokesperson for the ruling party.\n\nThe elections, scheduled for October, are expected to be closely contested, with the new alliance potentially changing the political landscape.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Emily Chen",
    publishedAt: "2023-04-11T16:40:00Z",
    category: "politics",
  },
  {
    id: "6",
    title: "Tech Giant Unveils Revolutionary AI System",
    summary:
      "Leading tech company has unveiled a new AI system that can understand and respond to complex human emotions.",
    content:
      'In a groundbreaking announcement that could reshape the field of artificial intelligence, tech giant TechNova has unveiled a revolutionary AI system capable of understanding and responding to complex human emotions.\n\nThe system, named \'EmotionAI\', uses advanced neural networks and machine learning algorithms to analyze facial expressions, voice tones, and language patterns to accurately identify a wide range of human emotions. According to TechNova, the AI can distinguish between subtle emotional states that even humans sometimes struggle to identify.\n\n"This represents a quantum leap in AI development," said Dr. Lisa Wang, Chief AI Scientist at TechNova. "EmotionAI doesn\'t just recognize basic emotions like happiness or sadness; it can detect complex emotional states like nostalgia, ambivalence, or even schadenfreude."\n\nThe company envisions numerous applications for the technology, from mental health support and customer service to education and entertainment. However, the announcement has also raised concerns among privacy advocates and ethicists.\n\n"An AI system that can read human emotions raises serious questions about privacy and consent," said Prof. James Miller, a leading AI ethicist. "There\'s also the risk of such technology being misused for manipulation or surveillance."\n\nTechNova has stated that they are committed to developing and deploying the technology responsibly, with strong privacy protections and ethical guidelines in place. The company plans to release a limited version of EmotionAI to select partners later this year for testing and further development.',
    image: "/placeholder.svg?height=400&width=600",
    author: "David Wilson",
    publishedAt: "2023-04-10T11:30:00Z",
    category: "trending",
  },
  {
    id: "7",
    title: "Record-Breaking Heatwave Continues Across the Country",
    summary:
      "The ongoing heatwave has broken temperature records in several cities, with no relief expected for at least another week.",
    content:
      'The record-breaking heatwave that has gripped the country for the past week shows no signs of abating, with meteorologists predicting that high temperatures will continue for at least another seven days.\n\nTemperature records have been shattered in several major cities, with the capital recording its highest ever temperature of 45°C yesterday. Health authorities have reported a surge in heat-related illnesses, with hospitals seeing a 30% increase in emergency admissions.\n\n"This is an unprecedented heatwave in terms of both intensity and duration," said Dr. Robert Johnson, a climate scientist at the National Weather Service. "We\'re seeing temperatures that are 8-10 degrees above the seasonal average."\n\nThe government has issued a level 3 heat alert and has advised people to stay indoors during the hottest parts of the day, drink plenty of fluids, and check on vulnerable neighbors and relatives. Cooling centers have been set up in public buildings across affected areas to provide relief for those without access to air conditioning.\n\nThe heatwave has also put severe strain on the power grid, with electricity consumption reaching record levels as people turn to air conditioners and fans for relief. Several areas have experienced rolling blackouts as utilities struggle to meet demand.\n\nAgricultural experts warn that the prolonged high temperatures could significantly impact crop yields, potentially leading to higher food prices later in the year. Water restrictions have already been implemented in several regions as reservoir levels drop.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Laura Martinez",
    publishedAt: "2023-04-09T13:25:00Z",
    category: "weather",
  },
  {
    id: "8",
    title: "Cricket Star Announces Retirement from International Cricket",
    summary:
      "Legendary cricket player has announced his retirement from international cricket after a career spanning 18 years.",
    content:
      'In an emotional press conference that brought tears to the eyes of fans and fellow players alike, legendary cricket star Rajiv Kumar has announced his retirement from international cricket after an illustrious career spanning 18 years.\n\nKumar, who made his international debut in 2005, has been a cornerstone of the national team for nearly two decades, representing the country in 120 Test matches, 350 One Day Internationals, and 80 T20 Internationals. During his career, he amassed over 25,000 runs across all formats and took 280 wickets with his occasional medium pace bowling.\n\n"It has been an incredible journey, and I am grateful for every moment I got to represent my country," Kumar said, his voice breaking with emotion. "But I believe the time has come for me to step aside and make way for the next generation of cricketers."\n\nTributes poured in from around the cricketing world following the announcement. "Rajiv is not just a great cricketer but a true ambassador of the sport," said the International Cricket Council president. "His contribution to cricket goes beyond statistics; he has inspired millions of young people to take up the game."\n\nKumar\'s career has been marked by numerous highlights, including leading the national team to World Cup victory in 2011, scoring 41 international centuries, and being named ICC Cricketer of the Year three times.\n\nWhile retiring from international cricket, Kumar confirmed that he will continue to play in domestic cricket and the Indian Premier League for at least another season. He also expressed his interest in taking up coaching or commentary roles in the future.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Alex Thompson",
    publishedAt: "2023-04-08T17:50:00Z",
    category: "cricket",
  },
  {
    id: "9",
    title: "Major Infrastructure Project Announced for Rural Areas",
    summary:
      "Government has announced a $50 billion infrastructure project aimed at improving connectivity in rural areas.",
    content:
      'The government has announced a massive $50 billion infrastructure project aimed at transforming connectivity and basic amenities in rural areas across the country. The project, named \'Rural Renaissance\', will be implemented over the next five years and is expected to benefit over 200 million people living in rural communities.\n\nAccording to the announcement made by the Prime Minister yesterday, the project will focus on building all-weather roads connecting every village to the nearest highway, providing high-speed internet connectivity to all rural schools and health centers, and ensuring reliable electricity supply to all rural households.\n\n"This is not just about infrastructure; it\'s about bridging the urban-rural divide and ensuring that every citizen, regardless of where they live, has access to the same opportunities and services," the Prime Minister said during the announcement ceremony.\n\nThe project will be funded through a combination of government allocations, international loans, and public-private partnerships. The government estimates that the project will create over 2 million jobs directly and indirectly during the implementation phase.\n\nRural development experts have welcomed the announcement but have also emphasized the need for proper implementation and monitoring. "The scale of this project is unprecedented, and its success will depend on effective coordination between various government departments and stakeholders," said Dr. Anita Desai, a rural development specialist.\n\nThe first phase of the project, focusing on road connectivity, is scheduled to begin next month, with other components to be rolled out gradually over the coming years.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Robert Chen",
    publishedAt: "2023-04-07T09:10:00Z",
    category: "national",
  },
  {
    id: "10",
    title: "Opposition Leader Calls for Early Elections Amid Economic Crisis",
    summary:
      "The leader of the main opposition party has called for early elections, citing the government's failure to address the ongoing economic crisis.",
    content:
      'The leader of the main opposition party has called for early elections, accusing the government of failing to address the ongoing economic crisis that has seen inflation soar to a 20-year high and unemployment reach double digits.\n\nIn a fiery speech delivered at a rally attended by thousands of supporters, the opposition leader described the current administration as "the most incompetent government in our nation\'s history" and urged the Prime Minister to "let the people decide" by calling early elections.\n\n"Every day this government remains in power is another day of suffering for ordinary citizens," the opposition leader declared. "Prices are rising, jobs are disappearing, and the government has no plan except to blame external factors for their own failures."\n\nThe call for early elections comes amid growing public discontent over the economic situation, with recent polls showing the government\'s approval rating at an all-time low of 28%. Several protests against rising prices and unemployment have been held in major cities over the past month.\n\nThe government has dismissed the opposition\'s demand, with the Prime Minister\'s office releasing a statement reaffirming that elections will be held as scheduled in October. The statement also accused the opposition of "playing politics" during a time of global economic challenges.\n\n"Instead of offering constructive solutions, the opposition is seeking to exploit the situation for political gain," the statement read. "The government remains focused on implementing measures to stabilize the economy and provide relief to affected citizens."',
    image: "/placeholder.svg?height=400&width=600",
    author: "Sophia Williams",
    publishedAt: "2023-04-06T14:35:00Z",
    category: "politics",
  },
  {
    id: "11",
    title: "Scientists Discover Potential Breakthrough in Cancer Treatment",
    summary:
      "Researchers have identified a new compound that shows promising results in targeting and destroying cancer cells while leaving healthy cells unharmed.",
    content:
      'In what could potentially be a major breakthrough in cancer treatment, scientists at the National Medical Research Institute have discovered a new compound that can selectively target and destroy cancer cells while leaving healthy cells unharmed.\n\nThe compound, named PMX-500, works by exploiting a specific metabolic vulnerability found only in cancer cells. In laboratory tests, PMX-500 was able to reduce tumor size by up to 70% in mouse models of breast, lung, and colorectal cancers, without causing significant side effects.\n\n"What makes PMX-500 particularly exciting is its selectivity," explained Dr. Sarah Johnson, the lead researcher on the project. "Current cancer treatments like chemotherapy often cause severe side effects because they can\'t distinguish between cancerous and healthy cells. PMX-500 appears to overcome this limitation."\n\nThe research, which was published yesterday in the prestigious journal Nature Medicine, has been described as "potentially game-changing" by independent experts in the field. However, they also caution that many promising treatments fail to translate from laboratory success to clinical effectiveness.\n\n"This is certainly a significant finding, but we need to remember that we\'re still in the early stages," said Professor Mark Williams, an oncologist not involved in the research. "The next steps will be to conduct further pre-clinical studies and, if those are successful, move on to human clinical trials."\n\nThe research team estimates that, if all goes well, PMX-500 could begin Phase 1 clinical trials in humans within the next two years. The development of the compound is being supported by a $25 million grant from the International Cancer Research Foundation.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Jennifer Lee",
    publishedAt: "2023-04-05T11:20:00Z",
    category: "trending",
  },
  {
    id: "12",
    title: "International Peace Talks Resume After Six-Month Hiatus",
    summary:
      "Peace negotiations between warring factions have resumed after a six-month suspension, raising hopes for an end to the three-year conflict.",
    content:
      'Peace negotiations aimed at ending the three-year conflict in the Eastern Region have resumed after a six-month hiatus, offering a glimmer of hope for millions of civilians caught in the crossfire.\n\nThe talks, being held in Geneva under the auspices of the United Nations, bring together representatives from the government and the main opposition alliance. The previous round of negotiations collapsed in October last year after both sides accused each other of violating a temporary ceasefire.\n\n"The fact that both parties have agreed to return to the negotiating table is itself a positive development," said the UN Special Envoy for the region. "There is a growing recognition on all sides that this conflict cannot be resolved militarily and that a political solution is the only way forward."\n\nThe conflict, which began as a political dispute but quickly escalated into armed confrontation, has claimed over 50,000 lives and displaced more than 3 million people. The humanitarian situation in the region has been described as "catastrophic" by aid agencies, with widespread food insecurity and limited access to healthcare and clean water.\n\nKey issues on the agenda for the current round of talks include a permanent ceasefire, the withdrawal of foreign forces, humanitarian access to affected areas, and a roadmap for political transition. Observers note that significant differences remain between the parties on these issues, but there appears to be more willingness to compromise than in previous negotiations.\n\n"We are cautiously optimistic," said a spokesperson for the International Crisis Group. "The pressure from the international community and the sheer exhaustion of the conflict may finally be creating conditions conducive to a peace agreement."',
    image: "/placeholder.svg?height=400&width=600",
    author: "Thomas Garcia",
    publishedAt: "2023-04-04T16:55:00Z",
    category: "international",
  },
]

export async function fetchNews(category: string) {
  try {
    // Try to fetch from the database
    const dbNews = await getNewsByCategory(category)

    // If we have results from the database, transform and return them
    if (dbNews && dbNews.length > 0) {
      return dbNews.map((item: { _id: { toString: () => any }; title: any; summary: any; content: any; image: any; author: any; publishedAt: any; category: any }) => ({
        id: item._id.toString(),
        title: item.title,
        summary: item.summary,
        content: item.content,
        image: item.image,
        author: item.author,
        publishedAt: item.publishedAt,
        category: item.category,
      }))
    }

    // Fallback to mock data if database is empty or not connected
    return mockNews.filter((item) => item.category === category)
  } catch (error) {
    console.error("Error fetching news:", error)
    // Fallback to mock data on error
    return mockNews.filter((item) => item.category === category)
  }
}

export async function fetchNewsById(id: string) {
  try {
    // Try to fetch from the database
    const dbNews = await getNewsById(id)

    // If we have a result from the database, transform and return it
    if (dbNews) {
      return {
        id: dbNews._id.toString(),
        title: dbNews.title,
        summary: dbNews.summary,
        content: dbNews.content,
        image: dbNews.image,
        author: dbNews.author,
        publishedAt: dbNews.publishedAt,
        category: dbNews.category,
      }
    }

    // Fallback to mock data if not found in database
    return mockNews.find((item) => item.id === id) || null
  } catch (error) {
    console.error("Error fetching news by ID:", error)
    // Fallback to mock data on error
    return mockNews.find((item) => item.id === id) || null
  }
}

export async function fetchNewsByIds(ids: string[]) {
  try {
    // If no ids, return empty array
    if (!ids || ids.length === 0) return []

    // Try to fetch from the database
    const dbNews = await getNewsByIds(ids)

    // If we have results from the database, transform and return them
    if (dbNews && dbNews.length > 0) {
      return dbNews.map((item: { _id: { toString: () => any; }; title: any; summary: any; content: any; image: any; author: any; publishedAt: any; category: any; }) => ({
        id: item._id.toString(),
        title: item.title,
        summary: item.summary,
        content: item.content,
        image: item.image,
        author: item.author,
        publishedAt: item.publishedAt,
        category: item.category,
      }))
    }

    // Fallback to mock data if database is empty
    return mockNews.filter((item) => ids.includes(item.id))
  } catch (error) {
    console.error("Error fetching news by IDs:", error)
    // Fallback to mock data on error
    return mockNews.filter((item) => ids.includes(item.id))
  }
}

export async function fetchRelatedNews(category: string, currentId: string) {
  try {
    // Try to fetch from the database
    const dbNews = await getRelatedNews(category, currentId)

    // If we have results from the database, transform and return them
    if (dbNews && dbNews.length > 0) {
      return dbNews.map((item: { _id: { toString: () => any; }; title: any; summary: any; content: any; image: any; author: any; publishedAt: any; category: any; }) => ({
        id: item._id.toString(),
        title: item.title,
        summary: item.summary,
        content: item.content,
        image: item.image,
        author: item.author,
        publishedAt: item.publishedAt,
        category: item.category,
      }))
    }

    // Fallback to mock data if database is empty
    return mockNews.filter((item) => item.category === category && item.id !== currentId).slice(0, 3)
  } catch (error) {
    console.error("Error fetching related news:", error)
    // Fallback to mock data on error
    return mockNews.filter((item) => item.category === category && item.id !== currentId).slice(0, 3)
  }
}

export async function fetchNewsByCategories(categories: string[]) {
  try {
    // If no categories, return empty array
    if (!categories || categories.length === 0) return []

    // For each category, fetch news
    let allNews: any[] = []
    for (const category of categories) {
      const news = await fetchNews(category)
      allNews = [...allNews, ...news]
    }

    // Sort by published date (newest first) and limit to 10 items
    return allNews.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, 10)
  } catch (error) {
    console.error("Error fetching news by categories:", error)
    // Fallback to mock data on error
    const result = mockNews.filter((item) => categories.includes(item.category))
    return result.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).slice(0, 10)
  }
}
