import asyncio
import mysql.connector.aio
import httpx
from bs4 import BeautifulSoup
import random
import re

BATCH_SIZE = 100
USER_AGENTS = [
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Ubuntu Chromium/37.0.2062.94 Chrome/37.0.2062.94 Safari/537.36",
    "Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/45.0.2454.85 Safari/537.36",
    "Mozilla/5.0 (Windows NT 6.1; WOW64; Trident/7.0; rv:11.0) like Gecko"
]

async def fetch_amazon_price(client, url):
    response = await client.get(url)
    response.raise_for_status()

    soup = BeautifulSoup(response.text, "lxml")
    current_price = soup.select_one(".a-price-whole").get_text(strip=True)
    current_price = re.sub(r"\D", "", current_price)
    return int(current_price)
    
async def main():
    conn = await mysql.connector.aio.connect(
        host="", # add your host
        user="", # add your user
        password="", # add your passowrd
        database="" # add your database
    )

    cursor = await conn.cursor()

    client = httpx.AsyncClient(headers={"User-Agent": random.choice(USER_AGENTS)}, follow_redirects=True)

    last_id = 0
    await cursor.execute("""SELECT id, url, originalPrice
    FROM products
    WHERE id > %s
    LIMIT %s""", (last_id, BATCH_SIZE))

    while True:
        rows = await cursor.fetchall()
        if not rows:
            break

        for row in rows:
            product_id = row[0]
            url = row[1]
            try:
                current_price = await fetch_amazon_price(client, url) # add email alerts if current price drops
                await cursor.execute("update products set currentPrice = %s where id = %s", (current_price, product_id))
                await conn.commit()
            except Exception as e:
                print(f"Failed to track product price: {e}")

            last_id = product_id
            await asyncio.sleep(1)

    await cursor.close()
    await conn.close()

asyncio.run(main())