import React, { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import NavigationBar from "../components/homepage/Navigation";
import { useParams } from "react-router-dom";

interface MentorProfile {
  _id: string;
  name: string;
  email: string;
  profilePhoto?: string;
  countryFlag?: string;
  title?: string;
  about?: string;
  speaks?: { language: string; level: string }[];
  badges?: { text: string; type: string }[];
  skills?: string[];
  reviews?: number;
}

const ProfilePage: React.FC = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState<MentorProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/mentor/mentor-data/${id}`);
        const data = await res.json();

        if (data.success) {
          setProfile(data.data);
        }
      } catch (err) {
        console.error("Error fetching mentor profile:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProfile();
  }, [id]);

  if (loading) return <div className="p-8 text-gray-600">Loading...</div>;
  if (!profile) return <div className="p-8 text-gray-600">Mentor not found</div>;

  return (
    <>
      <NavigationBar />
      <div className="max-w-5xl mx-auto p-6 bg-white shadow rounded-2xl">
        <div className="flex gap-8">
          {/* Profile Image */}
          <div className="w-48 h-48">
            <img
              src={profile.profilePhoto}
              alt={profile.name}
              className="w-full h-full rounded-xl object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-gray-900 flex items-center gap-2">
             {profile.name}{" "}
              <span className="text-2xl">{profile.countryFlag || "🌍"}</span>
            </h2>
            <p className="text-gray-600 mt-1">{profile.title}</p>

            {/* Speaks */}
            {profile.speaks && (
              <p className="text-gray-500 mt-2">
                Speaks:{" "}
                {profile.speaks.map((lang, idx) => (
                  <span
                    key={idx}
                    className="ml-2 bg-gray-100 px-2 py-1 rounded text-sm text-gray-700"
                  >
                    {lang.language}{" "}
                    <span className="text-xs text-green-600">{lang.level}</span>
                  </span>
                ))}
              </p>
            )}

            {/* Badges */}
            <div className="flex gap-3 mt-4 flex-wrap">
              {profile.badges?.map((badge, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    badge.type === "success"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {badge.text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mt-8 border-b">
          <button className="pb-2 border-b-2 border-green-600 font-medium text-green-700">
            About
          </button>
          <button className="pb-2 text-gray-600">Work experience</button>
          <button className="pb-2 text-gray-600">
            Reviews ({profile.reviews || 0})
          </button>
          <button className="pb-2 text-gray-600">Education</button>
          <button className="pb-2 text-gray-600">Availability</button>
        </div>

        {/* About Section */}
        <div className="mt-6 flex gap-8">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">About Me</h3>
            <p className="text-gray-700">{profile.about}</p>
          </div>

          {/* Contact Details */}
          <div className="w-1/3">
            <h3 className="text-lg font-semibold mb-2">Contact Details</h3>
            <div className="flex items-center gap-2 text-blue-600">
              <Mail size={16} />{" "}
              <a href={`mailto:${profile.email}`} className="hover:underline">
                {profile.email}
              </a>
            </div>
            <h3 className="text-lg font-semibold mt-4 mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills?.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
