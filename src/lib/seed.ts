import type { WinsRepository } from './repository';

type SampleWin = {
  title: string;
  date: string;
  url: string | null;
  description?: string | null;
};

const SAMPLE_WINS: SampleWin[] = [
  {
    title: 'Created a portfolio in Notion',
    date: '2026-05-18',
    url: 'https://www.notion.so/irenemsumalde/Irene-Sumalde-Portfolio-364ffa8d9f8880ec8444fac6fd9f8dc6',
  },
  {
    title:
      'Cron Job pulling from an API, practicing loops, file handling and parsing JSON data to structured format using several python modules (Pandas, OS, Logger, Subprocess) then dbt Kimball data models',
    date: '2026-05-11',
    url: 'https://www.notion.so/irenemsumalde/YouTube-Habits-Data-Pipeline-361ffa8d9f8880c3ae21c85c5a14c049',
  },
  {
    title: 'PySpark',
    date: '2026-05-04',
    url: null,
    description: 'Notes in physical notebook',
  },
  {
    title: 'Basic PowerBI Dashboard',
    date: '2026-04-26',
    url: 'https://www.notion.so/irenemsumalde/Power-BI-Notes-34effa8d9f88801ab656d085e907c6e0',
  },
  {
    title: 'dbt core',
    date: '2026-04-27',
    url: 'https://github.com/isumalde/aws_dbt_snowflake_project',
  },
  {
    title: 'Simple API pull using Pandas + Airflow standalone',
    date: '2026-02-23',
    url: 'https://www.notion.so/irenemsumalde/Building-a-YouTube-Data-Pipeline-with-Apache-Airflow-and-AWS-300ffa8d9f888061bbc1d69ad9808946',
  },
];

export async function seedSampleWinsIfNeeded(repository: WinsRepository): Promise<void> {
  if (await repository.hasSeededV1()) return;

  const existing = await repository.listAllWins();
  if (existing.length > 0) {
    await repository.markSeededV1();
    return;
  }

  const tags = await repository.listTags();
  const learning = tags.find((t) => t.name.toLowerCase() === 'learning');
  if (!learning) {
    await repository.markSeededV1();
    return;
  }

  for (const sample of SAMPLE_WINS) {
    await repository.createWin({
      title: sample.title,
      date: sample.date,
      tagId: learning.id,
      url: sample.url,
      description: sample.description ?? null,
    });
  }

  await repository.markSeededV1();
}
