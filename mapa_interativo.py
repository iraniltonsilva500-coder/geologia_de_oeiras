import streamlit as st
from streamlit_folium import st_folium
import folium

st.title("Exemplo interativo com streamlit-folium 🌎")

# Cria o mapa centralizado em São Paulo
m = folium.Map(location=[-23.55052, -46.633308], zoom_start=12)

# Adiciona um marcador fixo
folium.Marker(
    [-23.55052, -46.633308],
    popup="Centro de São Paulo",
    tooltip="Clique para ver o popup"
).add_to(m)

# Renderiza o mapa no Streamlit e captura as interações
st_data = st_folium(m, width=700, height=500)

# Exibe informações sobre o clique
st.write("### Dados retornados pelo mapa:")
st.write(st_data)

# Se o usuário clicar no mapa, mostra as coordenadas
if st_data and st_data["last_clicked"] is not None:
    lat = st_data["last_clicked"]["lat"]
    lng = st_data["last_clicked"]["lng"]
    st.success(f"📍 Você clicou em: Latitude {lat:.6f}, Longitude {lng:.6f}")
