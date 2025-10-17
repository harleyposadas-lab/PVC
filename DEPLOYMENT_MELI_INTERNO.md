# 🏢 OPCIONES INTERNAS DE MERCADO LIBRE PARA ALOJAR PROTOTIPOS

## 🎯 PLATAFORMAS INTERNAS MELI

### **1. FURY (Plataforma de Frontend de MELI) ⭐**
- **URL**: Fury interno de MELI
- **Ventajas**: 
  - ✅ Plataforma oficial de MELI para frontends
  - ✅ Integración con sistemas internos
  - ✅ URLs internas `.mercadolibre.com`
  - ✅ Acceso controlado por usuarios MELI

### **2. Kubernetes Clusters Internos**
- **Plataformas**: 
  - Staging environments
  - Development clusters
- **Ventajas**:
  - ✅ Infraestructura interna
  - ✅ Acceso via VPN corporativa
  - ✅ Control total de acceso

### **3. GitLab Pages Interno**
- **URL**: GitLab interno de MELI
- **Ventajas**:
  - ✅ Similar a GitHub Pages pero interno
  - ✅ Control de versiones
  - ✅ CI/CD integrado

### **4. Confluence + Attachments**
- **Limitación**: Solo para documentación
- **No recomendado**: No ejecuta JavaScript

---

## 🚀 RECOMENDACIÓN PARA MELI

### **OPCIÓN 1: FURY (MÁS RECOMENDADA)**

```bash
# Crear proyecto en Fury
fury create proyector-ventas-compras

# Subir archivos
fury deploy --env staging

# Obtener URL interna
https://proyector-ventas-compras.staging.mercadolibre.com
```

### **OPCIÓN 2: Kubernetes + Nginx**

```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: proyector-prototype
spec:
  replicas: 1
  selector:
    matchLabels:
      app: proyector-prototype
  template:
    metadata:
      labels:
        app: proyector-prototype
    spec:
      containers:
      - name: nginx
        image: nginx:alpine
        ports:
        - containerPort: 80
        volumeMounts:
        - name: html-volume
          mountPath: /usr/share/nginx/html
      volumes:
      - name: html-volume
        configMap:
          name: proyector-html
```

---

## 📋 PASOS RECOMENDADOS

### **1. Contactar al equipo de Fury**
- Slack: `#fury-support`
- Email: fury-team@mercadolibre.com
- Solicitar acceso para crear proyecto de prototipo

### **2. Preparar el deployment**
```bash
# Estructura requerida por Fury
proyector-ventas-compras/
├── package.json
├── src/
│   ├── listado-proyecciones.html
│   ├── Proyector_de_ventas_y_compras.html
│   ├── projections.js
│   ├── styles.css
│   └── [todos los demás archivos]
└── fury.json
```

### **3. Configurar acceso**
- Definir usuarios que pueden acceder
- Configurar permisos por equipos
- Establecer ambiente (staging/production)

---

## 🔐 CONTROL DE ACCESO INTERNO

### **Usuarios permitidos:**
- Equipo de Buying Operations
- Analistas Comerciales (según región)
- Product Managers del área
- Stakeholders específicos

### **Configuración típica:**
```json
{
  "access": {
    "teams": ["buying-operations", "commercial-analysts"],
    "users": ["usuario1@mercadolibre.com", "usuario2@mercadolibre.com"],
    "environments": ["staging"]
  }
}
```

---

## ⚡ ALTERNATIVA RÁPIDA

### **Si no tienes acceso a Fury inmediatamente:**

1. **Usar servidor de desarrollo interno**
2. **Subir a carpeta compartida en servidor**
3. **Configurar Nginx simple**
4. **Compartir IP:Puerto interno**

```bash
# En servidor interno
cd /var/www/html
mkdir proyector-prototype
# Copiar archivos
# Configurar Nginx
# Compartir: http://servidor-interno:8080/proyector-prototype/
```

---

## 📞 CONTACTOS INTERNOS

Para obtener acceso rápido, contacta:

1. **Fury Team**: `#fury-support` en Slack
2. **DevOps Team**: Para Kubernetes deployment
3. **IT Support**: Para servidores internos
4. **Tu Tech Lead**: Para permisos y aprovaciones

---

## 🎯 URL FINAL ESPERADA

Una vez desplegado en plataforma interna:
```
https://proyector-ventas-compras.staging.mercadolibre.com/listado-proyecciones.html
```

O en servidor interno:
```
http://servidor-dev.mercadolibre.com:8080/proyector-prototype/listado-proyecciones.html
```

---

## ⏱️ TIEMPO ESTIMADO

- **Con Fury**: 1-2 días (incluyendo permisos)
- **Con servidor interno**: 2-4 horas
- **Con Kubernetes**: 4-6 horas

¿Tienes acceso a alguna de estas plataformas internas?
