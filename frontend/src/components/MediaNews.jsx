import media1 from "../assets/media_1.png"
import media2 from "../assets/media_2.png"
import media3 from "../assets/media_3.png"
import media4 from "../assets/media_4.png"
import media5 from "../assets/media_5.png"
import media6 from "../assets/media_6.png"
import media7 from "../assets/media_7.png"
import media8 from "../assets/media_8.png"

const stories = [
  {
    image: media1,
    title: "Participation in Agricultural Outreach Program",
    text: `Rudrashivam Dairy actively participated in a regional agricultural
    outreach program aimed at promoting sustainable dairy practices.
    The event brought together farmers, officials, and experts to exchange
    knowledge on modern livestock management.
    Our team showcased best practices in milk quality, hygiene, and farm care.
    Such initiatives strengthen our commitment to responsible and ethical dairy
    farming while supporting the farming community at large.`
  },
  {
    image: media2,
    title: "On-Ground Field Activities & Community Engagement",
    text: `Our on-field activities highlight the practical implementation of
    modern dairy techniques.
    Team members interacted directly with farmers to understand real-world
    challenges and provide guidance.
    These engagements help us stay rooted in the community and continuously
    improve our processes.
    Direct farmer interaction ensures transparency, trust, and shared growth.`
  },
  {
    image: media3,
    title: "Recognition During Public & Institutional Events",
    text: `Rudrashivam Dairy has been acknowledged during several public programs
    for its contribution to quality dairy production.
    These moments reflect the collective effort of our team and collaborators.
    Public recognition motivates us to maintain high standards and innovate
    further.
    We consider such events milestones in our journey of excellence.`
  },
  {
    image: media4,
    title: "Government Communication & Official Correspondence",
    text: `Official letters and communications from government bodies signify
    institutional trust in our work.
    These interactions strengthen our role as a responsible dairy enterprise.
    Government engagement also allows us to align with national agricultural
    goals.
    Transparency and compliance remain core values of our operations.`
  }
]

function MediaNews() {
  return (
    <div className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">

        {/* Page Title */}
        <h1 className="text-5xl md:text-6xl text-green-900 text-center mb-20 font-semibold">
          Media & News
        </h1>

        {/* Story Sections */}
        <div className="space-y-28">
          {stories.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              } items-center gap-12`}
            >
              {/* Image */}
              <div className="md:w-1/2 overflow-hidden rounded-3xl shadow-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Text */}
              <div className="md:w-1/2">
                <h2 className="text-2xl font-semibold text-green-900 mb-4">
                  {item.title}
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Other Highlights */}
        <div className="mt-32">
          <h3 className="text-2xl font-semibold text-green-900 mb-6">
            Other Highlights
          </h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Participation in national and regional agricultural exhibitions</li>
            <li>Collaboration with government and institutional bodies</li>
            <li>Community outreach and farmer interaction programs</li>
            <li>Ongoing initiatives for sustainable dairy development</li>
          </ul>
        </div>

      </div>
    </div>
  )
}

export default MediaNews
