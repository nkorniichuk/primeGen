set(SOURCE
    PrimeGenerator.cpp
)

add_executable(primeGen ${SOURCE})

set_target_properties(primeGen PROPERTIES
    LINK_FLAGS "--bind"
)

target_link_options(primeGen PRIVATE
    "-sMODULARIZE=1"
    "-sEXPORT_ES6=1"
)
