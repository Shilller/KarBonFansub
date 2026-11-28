const totalMembers = 440;

function updateDiscord() {
  fetch("https://discord.com/api/guilds/1409237630620663892/widget.json")
    .then((res) => {
      if (!res.ok) throw new Error("API Hatası");
      return res.json();
    })
    .then((data) => {
      document.getElementById("online-count").textContent =
        "Toplam: " + totalMembers + " | Online: " + data.presence_count;
    })
    .catch((error) => {
      document.getElementById("online-count").textContent =
        "Sunucu Erişim Hatası!";
      console.warn("Discord API:", error);
    });
}

updateDiscord();
setInterval(updateDiscord, 30000);
