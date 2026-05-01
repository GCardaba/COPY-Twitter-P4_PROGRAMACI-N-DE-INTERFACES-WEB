'use client';

import PostCard from "@/components/PostCard";
import { followUser, getMyProfile, getProfile, unfollowUser } from "@/lib/api/api";
import { Post, User } from "@/types";
import { AxiosError } from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Header from "@/components/Header";

const ProfilePage = () => {
  const { id } = useParams();
  const router = useRouter();

  const [profile, setProfile] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);


  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const loadProfile =
      id === "me" ? getMyProfile() : getProfile(String(id));

    loadProfile
      .then((data) => {
        setProfile(data.user);
        setPosts(data.posts);
      })
      .catch((e: AxiosError) => {
        setError(e.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const toggleFollow = async () => {
    if (!profile) return;

    try {
      if (profile.isFollowing) {
        await unfollowUser(profile.id);
        setProfile({
          ...profile,
          isFollowing: false,
          followers: Math.max(0, (profile.followers || 0) - 1),
        });
      } else {
        await followUser(profile.id);
        setProfile({
          ...profile,
          isFollowing: true,
          followers: (profile.followers || 0) + 1,
        });
      }
    } catch (err) {
      console.error("Error toggling follow:", err);
    }
  };

  return (
    <>
      <Header />
      <main className="container">
        <span className="back-link" onClick={() => router.push("/")}>
          ← Volver
        </span>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}

        {profile && (
          <>
            <section className="profile-box">
              <div className="profile-cover"></div>

              <div className="profile-content">
                <div className="profile-avatar">
                  {profile.username.charAt(0).toUpperCase()}
                </div>

                <div className="profile-info">
                  <h1 className="profile-name">{profile.username}</h1>

                  {id !== "me" && (
                    <button className="follow-button" onClick={toggleFollow}>
                      {profile.isFollowing ? "Siguiendo" : "Seguir"}
                    </button>
                  )}
                </div>

                <div className="profile-stats">
                  <span>{profile.followers || 0} seguidores</span>
                  <span>{profile.following || 0} seguidos</span>
                </div>

                {profile.bio && <p>{profile.bio}</p>}
              </div>
            </section>

            <div className="section-title">
              Publicaciones ({posts.length})
            </div>

            {posts.length === 0 && (
              <p className="empty-message">Sin publicaciones aun</p>
            )}

            <section className="posts-list">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </section>


          </>
        )}
      </main>
    </>
  );
};

export default ProfilePage;
