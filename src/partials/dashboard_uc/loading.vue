<template>
  <div class="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50 z-50">
    <div class="flex flex-col items-center">
      <div class="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-2"></div>
      <p class="text-lg font-semibold text-white text-center">Loading</p>
      <!-- <p class="loading-random">{{ randomParagraph }}</p> --> <!-- Uncomment this line at your own risk. -->
    </div>
  </div>
</template>

<script>
  export default {
    name: 'LoadingPopup',
    data() {
    return {
      dyk: [
        "Did you know? There are more bicycles in Santander than sea lions. But there ARE sea lions.",
        "Did you know? The median number of wheels on a bicycle in Santander is 2.",
        "Did you know? Of all the dragons in Santander, none know how to ride a bicycle.",
        "Did you know? La Magdalena is not actually a magdalena. But you can ride a bicycle there.",
        "Did you know? The chance of phasing a bicycle through a wall in Santander is very low. But not 0.",
        "Did you know? The bicycles in Santander cannot move on their own. This is because they are not sentient (yet).",
        "Did you know? Bicycle riders in Santander are more likely to win the lottery (not scientifically proven).",
        "Did you know? If you lined up all the bicycles in Santander, you would achieve nothing.",
        "Did you know? If you went to the moon and back to Santander on a bicycle, we wouldn't be able to show it on a map.",
        "Did you know? You can ride a bicycle in Santander and there is nothing the authorities can do to stop you.",
      ],
      randomParagraph: ''
    };
  },

  mounted() {
    this.setRandomParagraph();
  },

  methods: {
    setRandomParagraph() {
      var randomIndex = Math.floor(Math.random() * this.dyk.length);
      this.randomParagraph = this.dyk[randomIndex];
    }
  }
};
</script>

<style scoped>
.loader {
  border-top-color: #4B5563;
  animation: spinner 1.5s linear infinite;
}

@keyframes spinner {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
