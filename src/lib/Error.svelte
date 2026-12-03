<script lang="ts">
  import { m } from "./paraglide/messages.js";
  import { getWSContext } from "$lib/ws-context";

  const ws = getWSContext();
  const errorMessages = [
    m["error.0"], m["error.1"], m["error.2"], m["error.3"], m["error.4"],
    m["error.5"], m["error.6"], m["error.7"], m["error.8"], m["error.9"],
    m["error.10"], m["error.11"], m["error.12"]
  ];
  const code = $derived(ws.message?.errorMesg);
  const errorMessage = $derived(typeof code === "number" ? errorMessages[code] : undefined);
</script>

<div class="flex flex-col gap-24 items-center text-center">
  <h1 class="font-bold px-6 text-6xl text-red-700 tracking-tighter uppercase">
    {errorMessage && ws.message ? errorMessage({ card: ws.message.card }) : m["error.0"]()}
  </h1>
  <svg
    width="360"
    height="360"
    viewBox="0 0 512 512"
    version="1.1"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    fill="#000000"
    ><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g
      id="SVGRepo_tracerCarrier"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></g><g id="SVGRepo_iconCarrier">
      <title>error-filled</title>
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g class="fill-red-700" transform="translate(42.666667, 42.666667)">
          <path
            d="M213.333333,3.55271368e-14 C331.136,3.55271368e-14 426.666667,95.5306667 426.666667,213.333333 C426.666667,331.136 331.136,426.666667 213.333333,426.666667 C95.5306667,426.666667 3.55271368e-14,331.136 3.55271368e-14,213.333333 C3.55271368e-14,95.5306667 95.5306667,3.55271368e-14 213.333333,3.55271368e-14 Z M262.250667,134.250667 L213.333333,183.168 L164.416,134.250667 L134.250667,164.416 L183.168,213.333333 L134.250667,262.250667 L164.416,292.416 L213.333333,243.498667 L262.250667,292.416 L292.416,262.250667 L243.498667,213.333333 L292.416,164.416 L262.250667,134.250667 Z"
            id="Combined-Shape"
          >
          </path>
        </g>
      </g>
    </g></svg
  >
</div>
