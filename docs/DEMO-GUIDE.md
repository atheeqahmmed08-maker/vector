# Vector demo walkthrough

These screenshots were captured in Chrome from the local static site at 1440 × 900. They show the interface and an illustrative pass. The browser walkthrough checked navigation, the Liwa filter, experience details, the pass form and the marketplace category selector.

## Start the site

From the repository root, run

```sh
python3 -m http.server 8000 --directory vector
```

Open [Vector home](http://127.0.0.1:8000/vector-concept.html). Use the navigation bar to move between sections.

## 1. Home

Select **Explore Al Dhafra** to open the field guide, or **Experiences** to browse hosted visits.

![Vector home](screenshots/01-home.jpg)

## 2. Discover

Choose a place on the map to read its introduction. Continue to Experiences to see the available walks.

![Discover Al Dhafra](screenshots/02-discover.jpg)

## 3. Filter experiences

Select Liwa under **Where**, then choose **Show experiences**. Open a matching card.

![Experience listings](screenshots/03-experiences.jpg)

## 4. Open the experience

Read the description and illustrative AED 100 per-person fee. Select **Continue to booking**.

![Experience details](screenshots/04-experience.jpg)

## 5. Preview the pass

Enter a visitor name, date and group size. Choose a payment preference and select **Show my pass**. The preview shows the visitor, assistant, fee and reference.

![Illustrative visit pass](screenshots/05-visit-pass.jpg)

## 6. Browse the marketplace

Select **Marketplace** and choose a goods category. The category selection works in the static preview. Seller records and search results require the server API.

![Marketplace](screenshots/06-marketplace.jpg)

## Scope of the demonstration

The static pass is generated in the browser. It does not save a booking, collect money or establish a confirmed visit. The screenshots do not demonstrate live seller records, payments or a public deployment. For the Bun server and its configuration, see [Vector setup](../vector/README.md).
